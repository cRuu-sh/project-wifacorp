// Rate limit in-memory per instance, dengan memori terbatas.
// - Jendela tetap per kunci (IP): `limit` permintaan per `windowMs`.
// - Entri kedaluwarsa dibersihkan berkala dan saat penyimpanan penuh.
// - Bila tetap penuh, entri tertua (urutan sisip Map) di-evict.

export type RateLimitResult = { limited: boolean; retryAfterSec: number }

export function createRateLimiter(opts: { limit: number; windowMs: number; maxEntries: number }) {
  const hits = new Map<string, { count: number; reset: number }>()
  const SWEEP_EVERY_MS = 60_000
  let lastSweep = 0

  function sweep(now: number) {
    for (const [key, v] of hits) if (v.reset <= now) hits.delete(key)
    lastSweep = now
  }

  return function hit(key: string): RateLimitResult {
    const now = Date.now()
    if (now - lastSweep >= SWEEP_EVERY_MS) sweep(now)

    const entry = hits.get(key)
    if (entry && entry.reset > now) {
      entry.count += 1
      const limited = entry.count > opts.limit
      return { limited, retryAfterSec: limited ? Math.max(1, Math.ceil((entry.reset - now) / 1000)) : 0 }
    }

    if (entry) hits.delete(key)
    if (hits.size >= opts.maxEntries) {
      sweep(now)
      // Masih penuh: buang entri tertua sampai ada ruang.
      while (hits.size >= opts.maxEntries) {
        const oldest = hits.keys().next().value
        if (oldest === undefined) break
        hits.delete(oldest)
      }
    }
    hits.set(key, { count: 1, reset: now + opts.windowMs })
    return { limited: false, retryAfterSec: 0 }
  }
}
