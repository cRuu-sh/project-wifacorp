// Base URL situs dari env NEXT_PUBLIC_SITE_URL (dibaca saat build).
// Bila kosong atau tidak valid: null, dan semua URL absolut (canonical, og:url, sitemap) dilewati tanpa error.
export function getSiteUrl(): URL | null {
    const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim()
    if (!raw) return null
    try {
        const url = new URL(raw)
        return url.protocol === 'http:' || url.protocol === 'https:' ? url : null
    } catch {
        return null
    }
}

export const absoluteUrl = (path: string): string | null => {
    const base = getSiteUrl()
    return base ? new URL(path, base).toString() : null
}
