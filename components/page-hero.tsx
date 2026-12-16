'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useTranslations } from 'next-intl'
import { ChevronRight } from 'lucide-react'

type HeroImage = { src: string; alt?: string }

type HomeHeroProps = {
    variant: 'home'
    title: string
    subtitle?: string
    /** Gambar statis: poster video, tampilan mobile, dan fallback prefers-reduced-motion. */
    image: HeroImage
    videoSrc?: string
}

type PageHeroProps = {
    variant?: 'page'
    title: React.ReactNode
    subtitle?: string
    /** Label breadcrumb untuk halaman ini (setelah "Beranda"). */
    crumb: string
    image?: HeroImage
    /** Tambah ruang bawah bila konten berikutnya menumpuk ke atas hero (pola box overlap). */
    overlap?: boolean
}

export type HeroProps = HomeHeroProps | PageHeroProps

// Video hanya diputar di layar >= md dan bila pengguna tidak meminta gerak dikurangi.
const VIDEO_QUERY = '(min-width: 768px) and (prefers-reduced-motion: no-preference)'

function useVideoAllowed(enabled: boolean) {
    const [allowed, setAllowed] = useState(false)

    useEffect(() => {
        if (!enabled) return
        const mq = window.matchMedia(VIDEO_QUERY)
        const update = () => setAllowed(mq.matches)
        update()
        mq.addEventListener('change', update)
        return () => mq.removeEventListener('change', update)
    }, [enabled])

    return allowed
}

/** URL gambar teroptimasi Next untuk atribut poster video (dipakai juga oleh <Image> di bawahnya). */
const posterUrl = (src: string) => `/_next/image?url=${encodeURIComponent(src)}&w=1920&q=75`

function HomeHero({ title, subtitle, image, videoSrc }: HomeHeroProps) {
    const showVideo = useVideoAllowed(Boolean(videoSrc))

    return (
        <section className="relative flex min-h-[560px] h-[100svh] max-h-[960px] w-full items-end overflow-hidden bg-navy-950">
            <Image
                src={image.src}
                alt={image.alt ?? ''}
                fill
                priority
                sizes="100vw"
                className="object-cover"
            />
            {showVideo && videoSrc && (
                <video
                    className="absolute inset-0 h-full w-full object-cover"
                    src={videoSrc}
                    poster={posterUrl(image.src)}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    aria-hidden="true"
                />
            )}
            {/* Overlay untuk kontras teks: gelap di bawah-kiri, tempat judul berada */}
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/55 to-navy-950/20" aria-hidden="true" />

            <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-16 sm:px-6 md:pb-24 lg:px-8">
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

function CompactHero({ title, subtitle, crumb, image, overlap }: PageHeroProps) {
    const tNav = useTranslations('Navbar')

    return (
        <section className="relative w-full overflow-hidden bg-navy-950 text-white">
            {image && (
                <>
                    <Image
                        src={image.src}
                        alt={image.alt ?? ''}
                        fill
                        priority
                        sizes="100vw"
                        className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/85 to-navy-950/60" aria-hidden="true" />
                </>
            )}

            <div
                className={`relative z-10 mx-auto max-w-7xl px-4 pt-[calc(var(--nav-height)+2rem)] sm:px-6 lg:px-8 lg:pt-[calc(var(--nav-height)+2.5rem)] ${overlap ? 'pb-28 md:pb-40' : 'pb-14 md:pb-20'}`}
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

/** Hero bersama untuk semua halaman. `variant="home"` untuk beranda (video), default ringkas dengan breadcrumb. */
export default function PageHero(props: HeroProps) {
    if (props.variant === 'home') return <HomeHero {...props} />
    return <CompactHero {...props} />
}
