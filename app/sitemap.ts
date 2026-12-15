import type { MetadataRoute } from 'next'
import { PAGE_PATHS } from '@/lib/seo'
import { getSiteUrl } from '@/lib/site'

// Tanpa NEXT_PUBLIC_SITE_URL tidak ada URL absolut yang valid, jadi sitemap dikosongkan.
export default function sitemap(): MetadataRoute.Sitemap {
    const site = getSiteUrl()
    if (!site) return []
    return Object.values(PAGE_PATHS).map((path) => ({
        url: new URL(path, site).toString(),
        changeFrequency: 'monthly',
        priority: path === '/' ? 1 : 0.8,
    }))
}
