import { isIP } from 'node:net'

// IP klien dari sumber tepercaya (OQ-67). Nilai yang bisa diisi klien tidak pernah dipakai.
//
// CONTACT_IP_HEADER (default "x-forwarded-for"):
//   - "x-forwarded-for": ambil hop ke-N dari KANAN, N = CONTACT_TRUSTED_PROXY_HOPS (default 1).
//     Dengan satu reverse proxy (Traefik), hop paling kanan adalah IP yang dilihat proxy itu.
//     Nilai di sebelah kirinya dikirim klien dan bisa dipalsukan, jadi diabaikan.
//   - Nama header lain (mis. "x-real-ip"): dipakai apa adanya. Hanya aman bila proxy
//     selalu menimpa header itu.
// Bila IP tidak bisa ditentukan atau formatnya tidak valid: null (pemanggil memakai kunci cadangan).

const DEFAULT_HEADER = 'x-forwarded-for'
const DEFAULT_HOPS = 1

function config() {
  const header = (process.env.CONTACT_IP_HEADER || DEFAULT_HEADER).trim().toLowerCase()
  const hops = Number.parseInt(process.env.CONTACT_TRUSTED_PROXY_HOPS ?? '', 10)
  return { header, hops: Number.isInteger(hops) && hops >= 1 && hops <= 10 ? hops : DEFAULT_HOPS }
}

function normalize(raw: string | undefined): string | null {
  if (!raw) return null
  let ip = raw.trim()
  if (ip.length === 0 || ip.length > 64) return null
  // "[::1]:1234" atau "1.2.3.4:1234" -> buang port.
  const bracket = ip.match(/^\[([^\]]+)\](?::\d+)?$/)
  if (bracket) ip = bracket[1]
  else if (/^\d{1,3}(\.\d{1,3}){3}:\d+$/.test(ip)) ip = ip.slice(0, ip.lastIndexOf(':'))
  return isIP(ip) ? ip.toLowerCase() : null
}

export function trustedClientIp(headers: Headers): string | null {
  const { header, hops } = config()
  const value = headers.get(header)
  if (!value) return null
  if (header === 'x-forwarded-for') {
    const parts = value.split(',').map((p) => p.trim()).filter(Boolean)
    return normalize(parts[parts.length - hops])
  }
  return normalize(value.split(',')[0])
}
