'use client'

import { useEffect, useRef, useState } from 'react'
import type { KeyboardEvent as ReactKeyboardEvent, FocusEvent as ReactFocusEvent } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { useLocaleSwitch } from '@/components/providers'
import type { Locale } from '@/lib/seo'
import { ArrowRight, ChevronDown, Mail, Phone, X } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { partnerCategories } from '@/data/partners'
import { telHref } from '@/lib/contact-validation'

type NavLink = { label: string; href: string; desc?: string }
type NavGroup = {
    key: string
    label: string
    href: string
    links?: NavLink[]
    highlight?: { title: string; desc: string; cta: string }
}

const OPEN_DELAY = 120
const CLOSE_DELAY = 180
const DRAWER_ID = 'mobile-nav-drawer'
const panelId = (key: string) => `nav-panel-${key}`
const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'

export default function Navbar() {
    const t = useTranslations('Navbar')
    const tBusiness = useTranslations('Business')
    const tContact = useTranslations('Contact')
    const tPartners = useTranslations('Partners')
    const { locale, setLocale } = useLocaleSwitch()
    const pathname = usePathname()
    const reduceMotion = useReducedMotion()

    const [isScrolled, setIsScrolled] = useState(false)
    const [isHidden, setIsHidden] = useState(false)
    const [openPanel, setOpenPanel] = useState<string | null>(null)
    const [drawerOpen, setDrawerOpen] = useState(false)
    const [openMobileSub, setOpenMobileSub] = useState<string | null>(null)
    const [prevPath, setPrevPath] = useState(pathname)

    const headerRef = useRef<HTMLElement>(null)
    const drawerRef = useRef<HTMLDivElement>(null)
    const closeBtnRef = useRef<HTMLButtonElement>(null)
    const hamburgerRef = useRef<HTMLButtonElement>(null)
    const triggerRefs = useRef<Record<string, HTMLButtonElement | null>>({})
    const panelRefs = useRef<Record<string, HTMLDivElement | null>>({})
    const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
    const openedBy = useRef<'hover' | 'click' | null>(null)
    const lastScrollY = useRef(0)

    const email = tContact('email')
    const phone = tContact('phone')

    const groups: NavGroup[] = [
        {
            key: 'about',
            label: t('about'),
            href: '/about',
            links: [
                { label: t('story'), href: '/about?tab=our-story' },
                { label: t('visionMission'), href: '/about?tab=visi-misi' },
                { label: t('value'), href: '/about?tab=value' },
                { label: t('team'), href: '/about?tab=team' },
                { label: t('license'), href: '/about?tab=lisensi' },
            ],
            highlight: { title: t('panel.about.title'), desc: t('panel.about.desc'), cta: t('panel.about.cta') },
        },
        {
            key: 'business',
            label: t('business'),
            href: '/business',
            links: [
                { label: t('construction'), href: '/business?type=konstruksi', desc: tBusiness('units.construction.desc') },
                { label: t('agribusiness'), href: '/business?type=agrobisnis', desc: tBusiness('units.agribusiness.desc') },
                { label: t('trading'), href: '/business?type=perdagangan', desc: tBusiness('units.trading.desc') },
                { label: t('healthcare'), href: '/business?type=kesehatan', desc: tBusiness('units.healthcare.desc') },
            ],
            highlight: { title: t('panel.business.title'), desc: t('panel.business.desc'), cta: t('panel.business.cta') },
        },
        {
            key: 'partners',
            label: t('partners'),
            href: '/partners',
            links: partnerCategories.map((c) => ({
                label: tPartners(`categories.${c.key}`),
                href: `/partners#${c.anchor}`,
                desc: t('partnerCount', { count: c.partners.length }),
            })),
            highlight: { title: t('panel.partners.title'), desc: t('panel.partners.desc'), cta: t('panel.partners.cta') },
        },
        { key: 'projects', label: t('projects'), href: '/work' },
    ]

    const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href))

    // Tutup panel & drawer saat route berpindah
    if (prevPath !== pathname) {
        setPrevPath(pathname)
        setOpenPanel(null)
        setDrawerOpen(false)
    }

    // Scroll: solid + auto-hide
    useEffect(() => {
        const handleScroll = () => {
            const y = window.scrollY
            setIsScrolled(y > 24)
            setIsHidden(y > lastScrollY.current && y > 120)
            lastScrollY.current = y
        }
        const raf = requestAnimationFrame(handleScroll)
        window.addEventListener('scroll', handleScroll, { passive: true })
        return () => {
            cancelAnimationFrame(raf)
            window.removeEventListener('scroll', handleScroll)
        }
    }, [])

    useEffect(() => () => {
        if (timer.current) clearTimeout(timer.current)
    }, [])

    // Panel desktop: Esc & klik di luar
    useEffect(() => {
        if (!openPanel) return
        const onKey = (e: KeyboardEvent) => {
            if (e.key !== 'Escape') return
            const focusInside = headerRef.current?.contains(document.activeElement)
            setOpenPanel(null)
            if (focusInside) triggerRefs.current[openPanel]?.focus()
        }
        const onPointer = (e: PointerEvent) => {
            if (!headerRef.current?.contains(e.target as Node)) setOpenPanel(null)
        }
        document.addEventListener('keydown', onKey)
        document.addEventListener('pointerdown', onPointer)
        return () => {
            document.removeEventListener('keydown', onKey)
            document.removeEventListener('pointerdown', onPointer)
        }
    }, [openPanel])

    // Drawer: kunci scroll body, fokus awal, tutup saat lebar >= lg
    useEffect(() => {
        if (!drawerOpen) return
        const prevOverflow = document.body.style.overflow
        document.body.style.overflow = 'hidden'
        const raf = requestAnimationFrame(() => closeBtnRef.current?.focus())
        const mq = window.matchMedia('(min-width: 1024px)')
        const onMq = () => { if (mq.matches) setDrawerOpen(false) }
        mq.addEventListener('change', onMq)
        return () => {
            document.body.style.overflow = prevOverflow
            cancelAnimationFrame(raf)
            mq.removeEventListener('change', onMq)
        }
    }, [drawerOpen])

    const clearTimer = () => {
        if (timer.current) {
            clearTimeout(timer.current)
            timer.current = null
        }
    }

    const scheduleOpen = (key: string) => {
        clearTimer()
        timer.current = setTimeout(() => {
            openedBy.current = 'hover'
            setOpenPanel(key)
        }, openPanel ? 0 : OPEN_DELAY)
    }

    const scheduleClose = () => {
        clearTimer()
        timer.current = setTimeout(() => setOpenPanel(null), CLOSE_DELAY)
    }

    const onTriggerClick = (key: string) => {
        clearTimer()
        if (openPanel === key && openedBy.current === 'hover') {
            openedBy.current = 'click'
            return
        }
        openedBy.current = 'click'
        setOpenPanel(openPanel === key ? null : key)
    }

    const focusInPanel = (key: string, which: 'first' | 'last') => {
        requestAnimationFrame(() => {
            const links = panelRefs.current[key]?.querySelectorAll<HTMLAnchorElement>('a[href]')
            if (!links?.length) return
            links[which === 'first' ? 0 : links.length - 1].focus()
        })
    }

    const onTriggerKeyDown = (key: string) => (e: ReactKeyboardEvent<HTMLButtonElement>) => {
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            e.preventDefault()
            clearTimer()
            openedBy.current = 'click'
            setOpenPanel(key)
            focusInPanel(key, e.key === 'ArrowDown' ? 'first' : 'last')
        }
    }

    const onPanelKeyDown = (e: ReactKeyboardEvent<HTMLDivElement>) => {
        const links = Array.from(e.currentTarget.querySelectorAll<HTMLAnchorElement>('a[href]'))
        if (!links.length) return
        const i = links.indexOf(document.activeElement as HTMLAnchorElement)
        let next = -1
        if (e.key === 'ArrowDown') next = (i + 1) % links.length
        else if (e.key === 'ArrowUp') next = (i - 1 + links.length) % links.length
        else if (e.key === 'Home') next = 0
        else if (e.key === 'End') next = links.length - 1
        if (next >= 0) {
            e.preventDefault()
            links[next].focus()
        }
    }

    // Fokus berpindah ke item top-level lain -> tutup panel yang terbuka
    const onHeaderFocus = (e: ReactFocusEvent<HTMLElement>) => {
        if (!openPanel) return
        const group = (e.target as HTMLElement).closest<HTMLElement>('[data-nav-group]')
        if (group?.dataset.navGroup !== openPanel) setOpenPanel(null)
    }

    const closeDrawer = () => {
        setDrawerOpen(false)
        hamburgerRef.current?.focus()
    }

    const onDrawerKeyDown = (e: ReactKeyboardEvent<HTMLDivElement>) => {
        if (e.key === 'Escape') {
            e.preventDefault()
            closeDrawer()
            return
        }
        if (e.key !== 'Tab' || !drawerRef.current) return
        const nodes = Array.from(drawerRef.current.querySelectorAll<HTMLElement>(FOCUSABLE))
            .filter((el) => !el.closest('[inert]'))
        if (!nodes.length) return
        const first = nodes[0]
        const last = nodes[nodes.length - 1]
        if (e.shiftKey && document.activeElement === first) {
            e.preventDefault()
            last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault()
            first.focus()
        }
    }

    const handleLanguageChange = (lang: Locale) => {
        if (lang === locale) return
        setLocale(lang)
    }

    const solid = isScrolled || openPanel !== null
    const hidden = isHidden && !openPanel && !drawerOpen

    const itemClass = (active: boolean) =>
        [
            'relative inline-flex h-full items-center gap-1.5 px-3 text-sm font-semibold transition-colors',
            'after:absolute after:inset-x-3 after:bottom-0 after:h-0.5 after:origin-left after:bg-brand-600 after:transition-transform',
            'hover:after:scale-x-100 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brand-600',
            active ? 'after:scale-x-100' : 'after:scale-x-0',
            solid
                ? active ? 'text-brand-600' : 'text-ink hover:text-brand-600'
                : 'text-white',
        ].join(' ')

    const renderLangSwitch = (dark: boolean) => (
        <div role="group" aria-label={t('language')} className="flex items-center gap-1">
            {(['id', 'en'] as const).map((lang) => {
                const current = locale === lang
                return (
                    <button
                        key={lang}
                        type="button"
                        onClick={() => handleLanguageChange(lang)}
                        aria-pressed={current}
                        className={`min-w-9 rounded-control px-2 py-1 text-xs font-semibold uppercase tracking-wider transition-colors focus-visible:outline-2 focus-visible:outline-brand-600 ${current
                            ? 'bg-brand-600 text-white'
                            : dark ? 'text-white/70 hover:text-white' : 'text-body hover:text-brand-600'
                            }`}
                    >
                        {lang}
                    </button>
                )
            })}
        </div>
    )

    return (
        <>
            <header
                ref={headerRef}
                onFocus={onHeaderFocus}
                className={`fixed inset-x-0 top-0 z-[100] transition-[translate,background-color,box-shadow] duration-300 motion-reduce:transition-none ${hidden ? '-translate-y-full' : ''}`}
            >
                {/* TOP BAR (desktop) */}
                <div
                    inert={isScrolled}
                    className={`hidden overflow-hidden bg-navy-950 text-white/80 transition-[max-height] duration-300 motion-reduce:transition-none lg:block ${isScrolled ? 'max-h-0' : 'max-h-10'}`}
                >
                    <div className="mx-auto flex h-10 max-w-7xl items-center justify-between px-8 text-xs">
                        <div className="flex items-center gap-6">
                            <a href={telHref(phone)} className="inline-flex items-center gap-2 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-brand-600">
                                <Phone size={14} aria-hidden="true" />
                                <span className="sr-only">{t('phone')}: </span>
                                {phone}
                            </a>
                            <a href={`mailto:${email}`} className="inline-flex items-center gap-2 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-brand-600">
                                <Mail size={14} aria-hidden="true" />
                                <span className="sr-only">{t('email')}: </span>
                                {email}
                            </a>
                        </div>
                        {renderLangSwitch(true)}
                    </div>
                </div>

                {/* MAIN BAR */}
                <div
                    className={`border-b transition-colors duration-300 motion-reduce:transition-none ${solid ? 'border-line bg-white shadow-card' : 'border-white/15 bg-transparent'}`}
                >
                    <div className={`mx-auto flex max-w-7xl items-stretch justify-between px-5 transition-[height] duration-300 motion-reduce:transition-none md:px-8 ${isScrolled ? 'h-16' : 'h-20'}`}>
                        {/* LOGO */}
                        <Link
                            href="/"
                            data-nav-group="logo"
                            className="flex shrink-0 items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-600"
                        >
                            <Image src="/logo_wifa.png" alt="" width={44} height={44} priority className="h-10 w-10 md:h-11 md:w-11" />
                            <span className={`font-display text-lg font-bold tracking-tight transition-colors md:text-xl ${solid ? 'text-ink' : 'text-white'}`}>
                                WIFACORP
                            </span>
                        </Link>

                        {/* DESKTOP MENU */}
                        <nav aria-label={t('mainNav')} className="hidden lg:flex">
                            <ul className="flex items-stretch">
                                {groups.map((g) => {
                                    const active = isActive(g.href)
                                    if (!g.links) {
                                        return (
                                            <li key={g.key} data-nav-group={g.key} className="flex">
                                                <Link
                                                    href={g.href}
                                                    aria-current={active ? 'page' : undefined}
                                                    className={itemClass(active)}
                                                >
                                                    {g.label}
                                                </Link>
                                            </li>
                                        )
                                    }
                                    const open = openPanel === g.key
                                    return (
                                        <li
                                            key={g.key}
                                            data-nav-group={g.key}
                                            className="flex"
                                            onMouseEnter={() => scheduleOpen(g.key)}
                                            onMouseLeave={scheduleClose}
                                        >
                                            <button
                                                ref={(el) => { triggerRefs.current[g.key] = el }}
                                                type="button"
                                                aria-expanded={open}
                                                aria-controls={panelId(g.key)}
                                                onClick={() => onTriggerClick(g.key)}
                                                onKeyDown={onTriggerKeyDown(g.key)}
                                                className={itemClass(active || open)}
                                            >
                                                {g.label}
                                                <ChevronDown
                                                    size={16}
                                                    aria-hidden="true"
                                                    className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
                                                />
                                            </button>

                                            {/* MEGA PANEL */}
                                            <div
                                                id={panelId(g.key)}
                                                ref={(el) => { panelRefs.current[g.key] = el }}
                                                onKeyDown={onPanelKeyDown}
                                                className={`absolute inset-x-0 top-full border-b border-line bg-white shadow-raised transition-[opacity,visibility,translate] duration-200 motion-reduce:transition-none ${open ? 'visible translate-y-0 opacity-100' : 'pointer-events-none invisible -translate-y-1 opacity-0'}`}
                                            >
                                                <div className="mx-auto grid max-w-7xl grid-cols-12 gap-10 px-8 py-10">
                                                    <div className="col-span-8">
                                                        <p className="px-3 text-xs font-semibold uppercase tracking-[0.12em] text-muted">
                                                            {g.label}
                                                        </p>
                                                        <ul className="mt-4 grid grid-cols-2 gap-x-8 gap-y-1">
                                                            {g.links.map((l) => (
                                                                <li key={l.href}>
                                                                    <Link
                                                                        href={l.href}
                                                                        onClick={() => setOpenPanel(null)}
                                                                        className="group flex min-h-11 flex-col justify-center rounded-control px-3 py-2.5 focus-visible:outline-2 focus-visible:outline-brand-600"
                                                                    >
                                                                        <span className="inline-flex items-center gap-2 text-[15px] font-semibold text-ink transition-colors group-hover:text-brand-600">
                                                                            {l.label}
                                                                            <ArrowRight size={14} aria-hidden="true" className="opacity-0 transition-opacity group-hover:opacity-100" />
                                                                        </span>
                                                                        {l.desc && (
                                                                            <span className="mt-1 text-sm leading-snug text-muted">{l.desc}</span>
                                                                        )}
                                                                    </Link>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </div>

                                                    {g.highlight && (
                                                        <div className="col-span-4 flex flex-col rounded-card bg-navy-950 p-8 text-white">
                                                            <p className="font-display text-h4 font-semibold">{g.highlight.title}</p>
                                                            <p className="mt-2 text-sm leading-relaxed text-white/75">{g.highlight.desc}</p>
                                                            <Link
                                                                href={g.href}
                                                                onClick={() => setOpenPanel(null)}
                                                                className="mt-auto inline-flex min-h-11 items-center gap-2 self-start rounded-control bg-brand-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                                                            >
                                                                {g.highlight.cta}
                                                                <ArrowRight size={16} aria-hidden="true" />
                                                            </Link>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        </li>
                                    )
                                })}
                            </ul>
                        </nav>

                        {/* RIGHT: CTA + HAMBURGER */}
                        <div className="flex items-center gap-3" data-nav-group="actions">
                            <Link
                                href="/#contact"
                                className={`hidden min-h-11 items-center rounded-control border px-5 text-sm font-semibold transition-colors hover:border-brand-600 hover:bg-brand-600 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 sm:inline-flex ${solid ? 'border-line text-ink' : 'border-white/40 text-white'}`}
                            >
                                {t('contact')}
                            </Link>

                            <button
                                ref={hamburgerRef}
                                type="button"
                                onClick={() => setDrawerOpen(true)}
                                aria-label={t('openMenu')}
                                aria-expanded={drawerOpen}
                                aria-controls={DRAWER_ID}
                                className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-control focus-visible:outline-2 focus-visible:outline-brand-600 lg:hidden"
                            >
                                {[0, 1, 2].map((i) => (
                                    <span key={i} aria-hidden="true" className={`block h-0.5 w-6 ${solid ? 'bg-ink' : 'bg-white'}`} />
                                ))}
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            {/* MOBILE / TABLET DRAWER */}
            <AnimatePresence>
                {drawerOpen && (
                    <motion.div
                        key="drawer"
                        id={DRAWER_ID}
                        ref={drawerRef}
                        role="dialog"
                        aria-modal="true"
                        aria-label={t('menu')}
                        onKeyDown={onDrawerKeyDown}
                        initial={reduceMotion ? { opacity: 0 } : { x: '100%' }}
                        animate={reduceMotion ? { opacity: 1 } : { x: 0 }}
                        exit={reduceMotion ? { opacity: 0 } : { x: '100%' }}
                        transition={{ type: 'tween', duration: 0.25, ease: 'easeOut' }}
                        className="fixed inset-0 z-[120] flex h-[100dvh] flex-col bg-navy-950 text-white lg:hidden"
                    >
                        <div className="flex h-20 shrink-0 items-center justify-between border-b border-white/10 px-5 md:px-8">
                            <Link href="/" onClick={() => setDrawerOpen(false)} className="flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-brand-600">
                                <Image src="/logo_wifa.png" alt="" width={40} height={40} className="h-10 w-10" />
                                <span className="font-display text-lg font-bold tracking-tight">WIFACORP</span>
                            </Link>
                            <button
                                ref={closeBtnRef}
                                type="button"
                                onClick={closeDrawer}
                                aria-label={t('closeMenu')}
                                className="flex h-11 w-11 items-center justify-center rounded-control border border-white/15 transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-brand-600"
                            >
                                <X size={22} aria-hidden="true" />
                            </button>
                        </div>

                        <nav aria-label={t('mainNav')} className="flex-1 overflow-y-auto overscroll-contain px-5 py-4 md:px-8">
                            <ul className="divide-y divide-white/10">
                                <li>
                                    <Link
                                        href="/"
                                        onClick={() => setDrawerOpen(false)}
                                        aria-current={pathname === '/' ? 'page' : undefined}
                                        className={`flex min-h-14 items-center text-lg font-semibold transition-colors hover:text-brand-500 focus-visible:outline-2 focus-visible:outline-brand-600 ${pathname === '/' ? 'text-brand-500' : ''}`}
                                    >
                                        {t('home')}
                                    </Link>
                                </li>
                                {groups.map((g) => {
                                    const active = isActive(g.href)
                                    if (!g.links) {
                                        return (
                                            <li key={g.key}>
                                                <Link
                                                    href={g.href}
                                                    onClick={() => setDrawerOpen(false)}
                                                    aria-current={active ? 'page' : undefined}
                                                    className={`flex min-h-14 items-center text-lg font-semibold transition-colors hover:text-brand-500 focus-visible:outline-2 focus-visible:outline-brand-600 ${active ? 'text-brand-500' : ''}`}
                                                >
                                                    {g.label}
                                                </Link>
                                            </li>
                                        )
                                    }
                                    const open = openMobileSub === g.key
                                    const subId = `mobile-sub-${g.key}`
                                    return (
                                        <li key={g.key}>
                                            <button
                                                type="button"
                                                onClick={() => setOpenMobileSub(open ? null : g.key)}
                                                aria-expanded={open}
                                                aria-controls={subId}
                                                className={`flex min-h-14 w-full items-center justify-between text-left text-lg font-semibold transition-colors hover:text-brand-500 focus-visible:outline-2 focus-visible:outline-brand-600 ${active || open ? 'text-brand-500' : ''}`}
                                            >
                                                {g.label}
                                                <ChevronDown size={20} aria-hidden="true" className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
                                            </button>
                                            <div
                                                id={subId}
                                                inert={!open}
                                                className={`grid transition-[grid-template-rows] duration-200 motion-reduce:transition-none ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
                                            >
                                                <ul className="overflow-hidden border-l-2 border-brand-600/40 pl-4">
                                                    {g.links.map((l) => (
                                                        <li key={l.href}>
                                                            <Link
                                                                href={l.href}
                                                                onClick={() => setDrawerOpen(false)}
                                                                className="flex min-h-11 items-center text-base text-white/75 transition-colors hover:text-brand-500 focus-visible:outline-2 focus-visible:outline-brand-600"
                                                            >
                                                                {l.label}
                                                            </Link>
                                                        </li>
                                                    ))}
                                                    {g.highlight && (
                                                        <li className="pb-3">
                                                            <Link
                                                                href={g.href}
                                                                onClick={() => setDrawerOpen(false)}
                                                                className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-brand-500 focus-visible:outline-2 focus-visible:outline-brand-600"
                                                            >
                                                                {g.highlight.cta}
                                                                <ArrowRight size={16} aria-hidden="true" />
                                                            </Link>
                                                        </li>
                                                    )}
                                                </ul>
                                            </div>
                                        </li>
                                    )
                                })}
                            </ul>

                            <Link
                                href="/#contact"
                                onClick={() => setDrawerOpen(false)}
                                className="mt-6 flex min-h-12 items-center justify-center rounded-control bg-brand-600 px-5 text-base font-semibold transition-colors hover:bg-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                            >
                                {t('contact')}
                            </Link>
                        </nav>

                        <div className="shrink-0 space-y-4 border-t border-white/10 px-5 py-5 md:px-8">
                            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-white/50">{t('getInTouch')}</p>
                            <div className="flex flex-col gap-1 text-sm">
                                <a href={telHref(phone)} className="inline-flex min-h-11 items-center gap-3 text-white/85 hover:text-white focus-visible:outline-2 focus-visible:outline-brand-600">
                                    <Phone size={18} aria-hidden="true" />
                                    <span className="sr-only">{t('phone')}: </span>
                                    {phone}
                                </a>
                                <a href={`mailto:${email}`} className="inline-flex min-h-11 items-center gap-3 text-white/85 hover:text-white focus-visible:outline-2 focus-visible:outline-brand-600">
                                    <Mail size={18} aria-hidden="true" />
                                    <span className="sr-only">{t('email')}: </span>
                                    {email}
                                </a>
                            </div>
                            <div className="[&_button]:min-h-11 [&_button]:min-w-11">
                                {renderLangSwitch(true)}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    )
}
