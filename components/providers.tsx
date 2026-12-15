'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { NextIntlClientProvider } from 'next-intl'
import idMessages from '@/messages/id.json'
import enMessages from '@/messages/en.json'
import { DEFAULT_LOCALE, documentTitle, isLocale, pageKeyFromPath, pageMeta, type Locale } from '@/lib/seo'

const MESSAGES = { id: idMessages, en: enMessages }

/** Sinkronkan <html lang>, judul, dan deskripsi dokumen dengan locale aktif. */
function useDocumentLocale(locale: Locale) {
    const pathname = usePathname()

    useEffect(() => {
        document.documentElement.lang = locale
        const page = pageKeyFromPath(pathname)
        if (!page) return
        document.title = documentTitle(page, locale)
        document.querySelector('meta[name="description"]')?.setAttribute('content', pageMeta(page, locale).description)
    }, [locale, pathname])
}

export default function Providers({ children }: { children: React.ReactNode }) {
    const [locale, setLocale] = useState<Locale>(DEFAULT_LOCALE)

    useEffect(() => {
        const saved = localStorage.getItem('locale')
        if (isLocale(saved)) setLocale(saved)
    }, [])

    useDocumentLocale(locale)

    return (
        <NextIntlClientProvider locale={locale} messages={MESSAGES[locale]} timeZone="Asia/Jakarta">
            {children}
        </NextIntlClientProvider>
    )
}
