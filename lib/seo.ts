import type { Metadata } from 'next'
import idMessages from '@/messages/id.json'
import enMessages from '@/messages/en.json'
import { FOUNDED_YEAR } from '@/lib/company'
import { firstYear } from '@/data/works'
import { getSiteUrl } from '@/lib/site'

export const DEFAULT_LOCALE = 'id'
export const LOCALES = ['id', 'en'] as const
export type Locale = (typeof LOCALES)[number]
export const isLocale = (v: unknown): v is Locale => v === 'id' || v === 'en'

export const SITE_NAME = 'WIFACORP'

export type PageKey = 'home' | 'about' | 'business' | 'partners' | 'work'

export const PAGE_PATHS: Record<PageKey, string> = {
    home: '/',
    about: '/about',
    business: '/business',
    partners: '/partners',
    work: '/work',
}

export const pageKeyFromPath = (path: string): PageKey | null =>
    (Object.keys(PAGE_PATHS) as PageKey[]).find((k) => PAGE_PATHS[k] === path) ?? null

const MESSAGES = { id: idMessages, en: enMessages }
const fill = (s: string, vars: Record<string, string | number>) =>
    s.replace(/\{(\w+)\}/g, (_, k: string) => String(vars[k] ?? `{${k}}`))

/** Judul (tanpa suffix merek) dan deskripsi halaman, dari messages/*.json. */
export function pageMeta(page: PageKey, locale: Locale = DEFAULT_LOCALE): { title: string; description: string } {
    const m = MESSAGES[locale]
    switch (page) {
        case 'home':
            return { title: SITE_NAME, description: fill(m.Meta.home, { founded: FOUNDED_YEAR }) }
        case 'about':
            return { title: m.About.title, description: fill(m.Meta.about, { founded: FOUNDED_YEAR }) }
        case 'business':
            return { title: m.Business.title, description: m.Meta.business }
        case 'partners':
            return { title: `${m.Partners.title} ${m.Partners.titleHighlight}`, description: m.Meta.partners }
        case 'work':
            return { title: m.Work.heroTitle, description: fill(m.Work.heroSubtitle, { since: firstYear }) }
    }
}

/** Judul dokumen lengkap: template root "%s | WIFACORP", kecuali judul sudah memuat nama merek. */
export const documentTitle = (page: PageKey, locale: Locale) => {
    const { title } = pageMeta(page, locale)
    return title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`
}

const OG_IMAGE = { url: '/logo_wifa.png', width: 1080, height: 1080, alt: SITE_NAME }

/** Metadata lengkap satu halaman (locale default: bahasa yang dirender server). */
export function buildMetadata(page: PageKey): Metadata {
    const { title, description } = pageMeta(page)
    const site = getSiteUrl()
    const path = PAGE_PATHS[page]
    const fullTitle = documentTitle(page, DEFAULT_LOCALE)

    return {
        title: fullTitle === title ? { absolute: title } : title,
        description,
        ...(site && { alternates: { canonical: path } }),
        openGraph: {
            type: 'website',
            siteName: SITE_NAME,
            locale: 'id_ID',
            alternateLocale: ['en_US'],
            title: fullTitle,
            description,
            ...(site && { url: path, images: [OG_IMAGE] }),
        },
        twitter: {
            card: 'summary',
            title: fullTitle,
            description,
            ...(site && { images: [OG_IMAGE.url] }),
        },
    }
}
