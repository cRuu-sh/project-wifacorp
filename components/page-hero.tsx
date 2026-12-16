'use client'

import Link from 'next/link'
import { useTranslations } from 'next-intl'
import { ChevronRight } from 'lucide-react'

type HomeHeroProps = {
    variant: 'home'
    title: string
    subtitle?: string
}

type PageHeroProps = {
    variant?: 'page'
    title: React.ReactNode
    subtitle?: string
    /** Label breadcrumb untuk halaman ini (setelah "Beranda"). */
    crumb: string
    /** Tambah ruang bawah bila konten berikutnya menumpuk ke atas hero (pola box overlap). */
    overlap?: boolean
}

export type HeroProps = HomeHeroProps | PageHeroProps

// Semua hero: navy solid datar (token navy-950), tanpa foto, video, gradient, atau overlay.
// Teks putih di atas navy-950 memenuhi kontras AA. Navbar transparan di atas hero tetap terbaca.
const HERO_BG = 'relative w-full bg-navy-950 text-white'
// Kontainer sejajar dengan grid konten halaman (max-w-7xl + padding horizontal yang sama).
const HERO_CONTAINER = 'relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'

function HomeHero({ title, subtitle }: HomeHeroProps) {
    return (
        <section className={HERO_BG}>
            <div className={`${HERO_CONTAINER} pt-[calc(var(--nav-height)+4rem)] pb-16 md:pt-[calc(var(--nav-height)+6rem)] md:pb-24 lg:pt-[calc(var(--nav-height)+7rem)] lg:pb-28`}>
                <div className="mb-6 h-1 w-12 rounded-full bg-brand-600" aria-hidden="true" />
                <h1 className="max-w-4xl font-display text-display font-bold text-white">
                    {title}
                </h1>
                {subtitle && (
                    <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/80 md:text-xl">
                        {subtitle}
                    </p>
                )}
            </div>
        </section>
    )
}

function CompactHero({ title, subtitle, crumb, overlap }: PageHeroProps) {
    const tNav = useTranslations('Navbar')

    return (
        <section className={HERO_BG}>
            <div
                className={`${HERO_CONTAINER} pt-[calc(var(--nav-height)+2rem)] lg:pt-[calc(var(--nav-height)+2.5rem)] ${overlap ? 'pb-28 md:pb-40' : 'pb-14 md:pb-20'}`}
            >
                <nav aria-label={tNav('breadcrumb')}>
                    <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/70">
                        <li>
                            <Link
                                href="/"
                                className="rounded-control transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                            >
                                {tNav('home')}
                            </Link>
                        </li>
                        <li aria-hidden="true">
                            <ChevronRight size={14} />
                        </li>
                        <li aria-current="page" className="font-medium text-white">
                            {crumb}
                        </li>
                    </ol>
                </nav>

                <h1 className="mt-5 max-w-3xl font-display text-h1 font-bold text-white">
                    {title}
                </h1>
                {subtitle && (
                    <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/80">
                        {subtitle}
                    </p>
                )}
            </div>
        </section>
    )
}

/** Hero bersama untuk semua halaman. `variant="home"` untuk beranda, default ringkas dengan breadcrumb. */
export default function PageHero(props: HeroProps) {
    if (props.variant === 'home') return <HomeHero {...props} />
    return <CompactHero {...props} />
}
