import { NextResponse } from 'next/server'
import { validateContact, type ContactPayload } from '@/lib/contact-validation'
import { createRateLimiter } from '@/lib/rate-limit'
import { trustedClientIp } from '@/lib/client-ip'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

// Kode error ke klien tetap sama dengan yang dipakai components/contact-section.tsx:
// validation | rateLimited | unavailable | sendFailed. Tidak ada detail internal di respons.
// Log hanya berisi jenis kejadian, tanpa nama, email, isi pesan, atau IP.

// --- Rate limit: 5 kiriman / 10 menit per IP tepercaya, memori terbatas ---
const RATE_LIMIT = 5
const RATE_WINDOW_MS = 10 * 60 * 1000
const RATE_MAX_ENTRIES = 5000
const rateLimit = createRateLimiter({ limit: RATE_LIMIT, windowMs: RATE_WINDOW_MS, maxEntries: RATE_MAX_ENTRIES })
// IP tidak diketahui: semua permintaan seperti itu berbagi satu kuota (konservatif, bukan dilewati).
const UNKNOWN_IP_KEY = 'ip:unknown'

// --- Batas permintaan ---
const MAX_BODY_BYTES = 8 * 1024
const ALLOWED_METHODS = 'POST'

// --- Pengiriman ---
const CHANNEL_TIMEOUT_MS = 10_000

const logEvent = (event: string) => console.warn(`[contact] ${event}`)

function json(body: unknown, status = 200, headers: Record<string, string> = {}) {
  return NextResponse.json(body, { status, headers: { 'Cache-Control': 'no-store', ...headers } })
}

// ---------------------------------------------------------------------------
// Origin / Referer
// ---------------------------------------------------------------------------

function hostOf(url: string | null | undefined): string | null {
  if (!url || url === 'null') return null
  try {
    return new URL(url).host.toLowerCase()
  } catch {
    return null
  }
}

const LOCAL_HOSTNAMES = new Set(['localhost', '127.0.0.1', '[::1]'])

/** Permintaan harus berasal dari situs sendiri (host NEXT_PUBLIC_SITE_URL atau header Host). */
function isAllowedOrigin(req: Request): boolean {
  const source = hostOf(req.headers.get('origin')) ?? hostOf(req.headers.get('referer'))
  if (!source) return false

  const allowed = new Set<string>()
  const siteHost = hostOf(process.env.NEXT_PUBLIC_SITE_URL)
  if (siteHost) allowed.add(siteHost)
  const hostHeader = req.headers.get('host')?.trim().toLowerCase()
  if (hostHeader) allowed.add(hostHeader)
  if (allowed.has(source)) return true

  if (process.env.NODE_ENV !== 'production') {
    const hostname = source.replace(/:\d+$/, '')
    return LOCAL_HOSTNAMES.has(hostname)
  }
  return false
}

// ---------------------------------------------------------------------------
// Body
// ---------------------------------------------------------------------------

const isJsonContentType = (value: string | null) =>
  (value ?? '').split(';')[0].trim().toLowerCase() === 'application/json'

/** Baca body dengan batas byte sebenarnya (tidak hanya percaya Content-Length). null = terlalu besar. */
async function readBodyLimited(req: Request, maxBytes: number): Promise<string | null> {
  if (!req.body) return ''
  const reader = req.body.getReader()
  const chunks: Uint8Array[] = []
  let total = 0
  for (;;) {
    const { done, value } = await reader.read()
    if (done) break
    total += value.byteLength
    if (total > maxBytes) {
      await reader.cancel().catch(() => {})
      return null
    }
    chunks.push(value)
  }
  const bytes = new Uint8Array(total)
  let offset = 0
  for (const c of chunks) {
    bytes.set(c, offset)
    offset += c.byteLength
  }
  return new TextDecoder('utf-8').decode(bytes)
}

type ContactBody = { name?: string; email?: string; message?: string; website?: string }
const KNOWN_FIELDS = ['name', 'email', 'message', 'website'] as const

/** Ambil hanya field yang dikenal; field dikenal yang bukan string = tidak valid. Field lain diabaikan. */
function pickFields(parsed: unknown): ContactBody | null {
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return null
  const src = parsed as Record<string, unknown>
  const out: ContactBody = {}
  for (const key of KNOWN_FIELDS) {
    if (!Object.prototype.hasOwnProperty.call(src, key) || src[key] === undefined) continue
    if (typeof src[key] !== 'string') return null
    out[key] = src[key] as string
  }
  return out
}

// ---------------------------------------------------------------------------
// Kanal pengiriman
// ---------------------------------------------------------------------------

async function fetchWithTimeout(url: string, init: RequestInit): Promise<Response> {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), CHANNEL_TIMEOUT_MS)
  try {
    return await fetch(url, { ...init, signal: controller.signal, cache: 'no-store' })
  } finally {
    clearTimeout(timer)
  }
}

const emailJsConfigured = () =>
  Boolean(process.env.EMAILJS_SERVICE_ID && process.env.EMAILJS_TEMPLATE_ID && process.env.EMAILJS_PUBLIC_KEY)
const sheetConfigured = () => Boolean(process.env.CONTACT_GSHEET_ENDPOINT)

async function sendViaEmailJs(data: ContactPayload): Promise<boolean> {
  // Nama dan email sudah satu baris tanpa karakter kontrol (validateContact), aman untuk header/subjek.
  // Pesan dikirim sebagai teks biasa: template EmailJS harus memakai {{message}} (di-escape), bukan {{{message}}}.
  const res = await fetchWithTimeout('https://api.emailjs.com/api/v1.0/email/send', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      service_id: process.env.EMAILJS_SERVICE_ID,
      template_id: process.env.EMAILJS_TEMPLATE_ID,
      user_id: process.env.EMAILJS_PUBLIC_KEY,
      ...(process.env.EMAILJS_PRIVATE_KEY ? { accessToken: process.env.EMAILJS_PRIVATE_KEY } : {}),
      template_params: {
        from_name: data.name,
        from_email: data.email,
        message: data.message,
        ...(process.env.CONTACT_TO_EMAIL ? { to_email: process.env.CONTACT_TO_EMAIL } : {}),
      },
    }),
  })
  if (!res.ok) logEvent(`channel_failed:emailjs status=${res.status}`)
  return res.ok
}

async function sendViaSheet(data: ContactPayload): Promise<boolean> {
  const endpoint = process.env.CONTACT_GSHEET_ENDPOINT as string
  const token = process.env.CONTACT_GSHEET_TOKEN
  const res = await fetchWithTimeout(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...data, ...(token ? { token } : {}) }),
  })
  if (!res.ok) {
    logEvent(`channel_failed:sheets status=${res.status}`)
    return false
  }
  // Apps Script membalas lewat redirect; bila balasannya JSON dengan ok:false (mis. token salah), anggap gagal.
  const text = await res.text().catch(() => '')
  try {
    const parsed = JSON.parse(text) as { ok?: unknown }
    if (parsed && typeof parsed === 'object' && parsed.ok === false) {
      logEvent('channel_failed:sheets rejected')
      return false
    }
  } catch {
    // Balasan bukan JSON (skrip lama): status 2xx dianggap berhasil.
  }
  return true
}

async function tryChannel(name: string, send: () => Promise<boolean>): Promise<boolean> {
  try {
    return await send()
  } catch (err) {
    const kind = err instanceof Error && err.name === 'AbortError' ? 'timeout' : 'error'
    logEvent(`channel_failed:${name} ${kind}`)
    return false
  }
}

// ---------------------------------------------------------------------------
// Handler
// ---------------------------------------------------------------------------

export async function POST(req: Request) {
  if (!isAllowedOrigin(req)) {
    logEvent('origin_rejected')
    return json({ error: 'sendFailed' }, 403)
  }

  if (!isJsonContentType(req.headers.get('content-type'))) {
    logEvent('unsupported_media_type')
    return json({ error: 'validation' }, 415)
  }

  const declared = Number(req.headers.get('content-length') ?? '0')
  if (Number.isFinite(declared) && declared > MAX_BODY_BYTES) {
    logEvent('payload_too_large')
    return json({ error: 'validation' }, 413)
  }

  const ip = trustedClientIp(req.headers)
  const rl = rateLimit(ip ? `ip:${ip}` : UNKNOWN_IP_KEY)
  if (rl.limited) {
    logEvent('rate_limited')
    return json({ error: 'rateLimited' }, 429, { 'Retry-After': String(rl.retryAfterSec) })
  }

  const raw = await readBodyLimited(req, MAX_BODY_BYTES).catch(() => '')
  if (raw === null) {
    logEvent('payload_too_large')
    return json({ error: 'validation' }, 413)
  }

  let body: ContactBody | null = null
  try {
    body = pickFields(JSON.parse(raw))
  } catch {
    body = null
  }
  if (!body) {
    logEvent('invalid_body')
    return json({ error: 'validation' }, 400)
  }

  // Honeypot: bot mengisi field tersembunyi. Balas sukses palsu, tidak dikirim.
  if (body.website && body.website.trim() !== '') {
    logEvent('honeypot')
    return json({ ok: true })
  }

  const { data, errors } = validateContact(body)
  if (Object.keys(errors).length > 0) {
    return json({ error: 'validation', fields: errors }, 400)
  }

  const channels: [string, () => Promise<boolean>][] = []
  if (emailJsConfigured()) channels.push(['emailjs', () => sendViaEmailJs(data)])
  if (sheetConfigured()) channels.push(['sheets', () => sendViaSheet(data)])
  if (channels.length === 0) {
    logEvent('not_configured')
    return json({ error: 'unavailable' }, 503)
  }

  // Berurutan: kanal pertama yang berhasil cukup; bila gagal, coba kanal berikutnya.
  for (const [name, send] of channels) {
    if (await tryChannel(name, send)) return json({ ok: true })
  }

  logEvent('all_channels_failed')
  return json({ error: 'sendFailed' }, 502)
}

function methodNotAllowed() {
  return json({ error: 'validation' }, 405, { Allow: ALLOWED_METHODS })
}

export const GET = methodNotAllowed
export const HEAD = methodNotAllowed
export const PUT = methodNotAllowed
export const PATCH = methodNotAllowed
export const DELETE = methodNotAllowed
export const OPTIONS = methodNotAllowed
