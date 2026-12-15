'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { usePathname } from 'next/navigation'
import { NextIntlClientProvider, useTranslations } from 'next-intl'
import idMessages from '@/messages/id.json'
import enMessages from '@/messages/en.json'
import { DEFAULT_LOCALE, documentTitle, isLocale, pageKeyFromPath, pageMeta, type Locale } from '@/lib/seo'

const MESSAGES = { id: idMessages, en: enMessages }
const STORAGE_KEY = 'locale'

type LocaleContextValue = { locale: Locale; setLocale: (locale: Locale) => void }
const LocaleContext = createContext<LocaleContextValue | null>(null)

/** Ganti bahasa tanpa reload: state halaman (scroll, tab aktif, drawer) tetap. */
export function useLocaleSwitch() {
    const ctx = useContext(LocaleContext)
    if (!ctx) throw new Error('useLocaleSwitch harus dipakai di dalam <Providers>')
    return ctx
}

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

function SkipLink() {
    const t = useTranslations('Navbar')
    return (
        <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-control focus:bg-white focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:text-ink focus:shadow-raised"
        >
            {t('skipToContent')}
        </a>
    )
}

export default function Providers({ children }: { children: React.ReactNode }) {
    const [locale, setLocaleState] = useState<Locale>(DEFAULT_LOCALE)

    useEffect(() => {
        const saved = localStorage.getItem(STORAGE_KEY)
        if (isLocale(saved)) setLocaleState(saved)
    }, [])

    const setLocale = useCallback((next: Locale) => {
        localStorage.setItem(STORAGE_KEY, next)
        setLocaleState(next)
    }, [])

    useDocumentLocale(locale)

    const value = useMemo(() => ({ locale, setLocale }), [locale, setLocale])

    return (
        <LocaleContext.Provider value={value}>
            <NextIntlClientProvider locale={locale} messages={MESSAGES[locale]} timeZone="Asia/Jakarta">
                <SkipLink />
                {children}
            </NextIntlClientProvider>
        </LocaleContext.Provider>
    )
}
