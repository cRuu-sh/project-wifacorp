import { NextResponse } from 'next/server'
import { validateContact, type ContactPayload } from '@/lib/contact-validation'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

// --- Rate limit sederhana (in-memory, per instance) ---
const RATE_LIMIT = 5
const RATE_WINDOW_MS = 10 * 60 * 1000
const hits = new Map<string, { count: number; reset: number }>()

function isRateLimited(ip: string): boolean {
  const now = Date.now()
  if (hits.size > 5000) {
    for (const [key, v] of hits) if (v.reset <= now) hits.delete(key)
  }
  const entry = hits.get(ip)
  if (!entry || entry.reset <= now) {
    hits.set(ip, { count: 1, reset: now + RATE_WINDOW_MS })
    return false
  }
  entry.count += 1
  return entry.count > RATE_LIMIT
}

function clientIp(req: Request): string {
  const fwd = req.headers.get('x-forwarded-for')
  if (fwd) return fwd.split(',')[0].trim()
  return req.headers.get('x-real-ip') ?? 'unknown'
}

// --- Pengiriman ---
const TIMEOUT_MS = 10_000

async function sendViaEmailJs(data: ContactPayload): Promise<boolean> {
  const serviceId = process.env.EMAILJS_SERVICE_ID
  const templateId = process.env.EMAILJS_TEMPLATE_ID
  const publicKey = process.env.EMAILJS_PUBLIC_KEY
  if (!serviceId || !templateId || !publicKey) return false

  const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    signal: AbortSignal.timeout(TIMEOUT_MS),
    body: JSON.stringify({
      service_id: serviceId,
      template_id: templateId,
      user_id: publicKey,
      ...(process.env.EMAILJS_PRIVATE_KEY ? { accessToken: process.env.EMAILJS_PRIVATE_KEY } : {}),
      template_params: {
        from_name: data.name,
        from_email: data.email,
        message: data.message,
        ...(process.env.CONTACT_TO_EMAIL ? { to_email: process.env.CONTACT_TO_EMAIL } : {}),
      },
    }),
  })
  return res.ok
}

async function sendViaSheet(data: ContactPayload): Promise<boolean> {
  const endpoint = process.env.CONTACT_GSHEET_ENDPOINT
  if (!endpoint) return false

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    signal: AbortSignal.timeout(TIMEOUT_MS),
    body: JSON.stringify(data),
  })
  return res.ok
}

const isConfigured = () =>
  Boolean(
    (process.env.EMAILJS_SERVICE_ID && process.env.EMAILJS_TEMPLATE_ID && process.env.EMAILJS_PUBLIC_KEY) ||
      process.env.CONTACT_GSHEET_ENDPOINT,
  )

export async function POST(req: Request) {
  let body: Record<string, unknown>
  try {
    const parsed = await req.json()
    if (!parsed || typeof parsed !== 'object') throw new Error('invalid body')
    body = parsed as Record<string, unknown>
  } catch {
    return NextResponse.json({ error: 'validation' }, { status: 400 })
  }

  // Honeypot: bot mengisi field tersembunyi. Balas sukses palsu, tidak dikirim.
  if (typeof body.website === 'string' && body.website.trim() !== '') {
    return NextResponse.json({ ok: true })
  }

  if (isRateLimited(clientIp(req))) {
    return NextResponse.json({ error: 'rateLimited' }, { status: 429 })
  }

  const { data, errors } = validateContact(body)
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ error: 'validation', fields: errors }, { status: 400 })
  }

  if (!isConfigured()) {
    console.error('[contact] tidak ada kanal pengiriman yang dikonfigurasi (cek environment variable)')
    return NextResponse.json({ error: 'unavailable' }, { status: 503 })
  }

  try {
    if (await sendViaEmailJs(data)) return NextResponse.json({ ok: true })
  } catch (err) {
    console.warn('[contact] EmailJS gagal, mencoba Google Sheets:', err instanceof Error ? err.name : 'unknown')
  }

  try {
    if (await sendViaSheet(data)) return NextResponse.json({ ok: true })
  } catch (err) {
    console.error('[contact] Google Sheets gagal:', err instanceof Error ? err.name : 'unknown')
  }

  return NextResponse.json({ error: 'sendFailed' }, { status: 502 })
}
