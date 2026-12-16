'use client'

import { useState, useEffect } from 'react'
import type { ReactNode } from 'react'
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { useSearchParams } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { Suspense } from 'react'
import { Building2, Handshake, Lightbulb, Medal, ShieldCheck, Target, Compass } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import PartnersSection from "@/components/partners-section"
import ContactSection from "@/components/contact-section"
import PageHero from '@/components/page-hero'
import { accentBarClass, sectionTitleClass } from '@/lib/ui'
import { FOUNDED_YEAR } from '@/lib/company'

const TAB_IDS = ['our-story', 'visi-misi', 'value', 'team', 'lisensi'] as const
type TabId = (typeof TAB_IDS)[number]
const isTabId = (v: string | null): v is TabId => v !== null && (TAB_IDS as readonly string[]).includes(v)

const TIMELINE = ['1992', '1999', '2008', '2024'] as const
const VISION_ITEMS = ['integrity', 'responsibility', 'sustainability', 'innovation'] as const
const MISSION_ITEMS = ['mission1', 'mission2', 'mission3', 'mission4'] as const

const VALUES: { key: string; icon: LucideIcon }[] = [
    { key: 'integrity', icon: ShieldCheck },
    { key: 'quality', icon: Medal },
    { key: 'collaboration', icon: Handshake },
    { key: 'innovation', icon: Lightbulb },
]

const TEAM_UNITS = [
    { key: 'andika', name: 'PT. Andika Karya Sejahtera' },
    { key: 'ilham', name: 'CV. Ilham Nusantara' },
    { key: 'medistra', name: 'PT WIFA Medistra Nusantara' },
] as const

const LICENSES = [
    {
        name: 'PT. Andika Karya Sejahtera',
        items: [
            { label: 'deed', suffix: ' (CV. Andika)', detail: 'No. 10 | 29-12-1992' },
            { label: 'deed', suffix: ' (PT AKS)', detail: 'No. 14 | 19-01-2008' },
            { label: 'nib', suffix: '', detail: '0220008670983' },
        ],
    },
    {
        name: 'CV. Ilham Nusantara',
        items: [
            { label: 'deed', suffix: '', detail: 'No. 15 | 22-01-1999' },
            { label: 'nib', suffix: '', detail: '0220100430885' },
        ],
    },
    {
        name: 'PT. Wifa Medistra Nusantara',
        items: [
            { label: 'deed', suffix: '', detail: 'No. 01 | 02-12-2024' },
            { label: 'nib', suffix: '', detail: '2212240014926' },
        ],
    },
] as const

/** Heading seragam untuk semua tab About: rata tengah, garis aksen, subjudul opsional. */
function SectionHeading({ title, subtitle }: { title: ReactNode; subtitle?: string }) {
    return (
        <div className="text-center">
            <h2 className={sectionTitleClass}>
                {title}
            </h2>
            <div className={`${accentBarClass} mx-auto mt-4`} aria-hidden="true" />
            {subtitle && (
                <p className="mx-auto mt-6 max-w-2xl text-base md:text-lg leading-relaxed text-body">
                    {subtitle}
                </p>
            )}
        </div>
    )
}

function AboutContent({ tabParam }: { tabParam: string | null }) {
    const [activeTab, setActiveTab] = useState<TabId>('our-story')
    const tAbout = useTranslations('About')
    const tNav = useTranslations('Navbar')

    const tabs: { id: TabId; label: string }[] = [
        { id: 'our-story', label: tAbout('tabs.story') },
        { id: 'visi-misi', label: tAbout('tabs.visionMission') },
        { id: 'value', label: tAbout('tabs.value') },
        { id: 'team', label: tAbout('tabs.team') },
        { id: 'lisensi', label: tAbout('tabs.license') },
    ]

    useEffect(() => {
        const tab = tabParam
        if (isTabId(tab)) {
            setActiveTab(tab)
        }
    }, [tabParam])

    const panelClass = 'animate-in fade-in slide-in-from-bottom-4 duration-700 space-y-12 md:space-y-16'

    return (
        <div className="min-h-screen bg-white">
            <Navbar />
            <main id="main-content" tabIndex={-1} className="focus:outline-none">

            {/* HERO + BOX KONTEN (OVERLAP) */}
            <div className="relative w-full">
                <PageHero
                    title={tAbout('title')}
                    subtitle={tAbout('subtitle')}
                    crumb={tNav('about')}
                    overlap
                />

                {/* WHITE CONTENT BOX (OVERLAP) */}
                <div className="relative z-20 -mt-24 md:-mt-32 px-4 pb-4 md:px-8 md:pb-8 flex justify-center">
                    <div className="bg-white border border-line rounded-card shadow-raised w-full md:w-[85%] max-w-6xl px-5 pb-10 pt-12 sm:px-8 md:p-12 relative overflow-hidden">
                        {/* Top Red Border Accent */}
                        <div className="absolute top-0 left-0 w-full h-1 bg-brand-600" aria-hidden="true"></div>

                        {/* TAB NAVIGATION */}
                        <div className="flex flex-wrap justify-center gap-2 md:gap-3 mb-12 md:mb-16">
                            {tabs.map((tab) => (
                                <button
                                    key={tab.id}
                                    type="button"
                                    onClick={() => setActiveTab(tab.id)}
                                    aria-pressed={activeTab === tab.id}
                                    className={`min-h-11 px-4 md:px-6 rounded-control text-sm font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 ${activeTab === tab.id
                                        ? 'bg-brand-600 text-white'
                                        : 'bg-surface text-body hover:bg-line'
                                        }`}
                                >
                                    {tab.label}
                                </button>
                            ))}
                        </div>

                        {/* TAB CONTENT AREA */}
                        <div>

                            {/* 1. OUR STORY (PROFILE) */}
                            {activeTab === 'our-story' && (
                                <div className={`${panelClass} max-w-4xl mx-auto`}>
                                    <div className="space-y-8">
                                        <SectionHeading title={tAbout('story.title')} />
                                        <div className="mx-auto max-w-3xl space-y-6 text-body leading-relaxed text-base md:text-lg text-left md:text-center">
                                            <p>
                                                {tAbout.rich('story.intro', {
                                                    brand: (chunks) => <span className="text-brand-600 font-bold">{chunks}</span>,
                                                    founded: FOUNDED_YEAR,
                                                })}
                                            </p>
                                            <p className="bg-surface p-6 rounded-card border-l-4 border-ink text-sm md:text-base text-left">
                                                {tAbout('story.clients')}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="space-y-12">
                                        <SectionHeading
                                            title={<>{tAbout('story.historyTitle')} <span className="text-brand-600">{tAbout('story.historyHighlight')}</span></>}
                                        />

                                        <div className="relative max-w-5xl mx-auto">
                                            {/* Garis Tengah (Hanya muncul di Desktop) */}
                                            <div className="absolute left-1/2 -translate-x-1/2 h-full w-0.5 bg-line hidden md:block" aria-hidden="true"></div>

                                            <ol className="space-y-8 md:space-y-12">
                                                {TIMELINE.map((year, idx) => (
                                                    <li key={year} className={`relative flex items-stretch justify-between w-full ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>

                                                        {/* Sisi Kosong untuk Spacer di Desktop */}
                                                        <div className="hidden md:block md:w-[45%]" aria-hidden="true"></div>

                                                        {/* Dot di Tengah */}
                                                        <div className="absolute left-1/2 top-8 -translate-x-1/2 w-4 h-4 rounded-full bg-white border-4 border-brand-600 z-10 hidden md:block shadow-card" aria-hidden="true"></div>

                                                        {/* Konten Card */}
                                                        <div className="relative w-full md:w-[45%] pl-8 md:pl-0">
                                                            {/* Garis Vertikal Mobile */}
                                                            <div className="absolute left-[7px] top-0 h-full w-0.5 bg-line md:hidden" aria-hidden="true"></div>
                                                            {/* Dot Mobile */}
                                                            <div className="absolute left-0 top-8 w-4 h-4 rounded-full bg-white border-4 border-brand-600 z-10 md:hidden" aria-hidden="true"></div>

                                                            <div className={`h-full p-6 rounded-card bg-white border border-line shadow-card ${idx % 2 === 0 ? 'md:text-left' : 'md:text-right'}`}>
                                                                <h3 className="font-display text-h3 font-bold text-brand-600 mb-2">
                                                                    {year}
                                                                </h3>
                                                                <p className="text-body leading-relaxed text-sm md:text-base">
                                                                    {tAbout(`story.timeline.y${year}`)}
                                                                </p>
                                                            </div>
                                                        </div>
                                                    </li>
                                                ))}
                                            </ol>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* 2. VISI & MISI */}
                            {activeTab === 'visi-misi' && (
                                <div className={`${panelClass} max-w-5xl mx-auto`}>
                                    <SectionHeading title={tAbout('tabs.visionMission')} />

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                                        {/* VISI */}
                                        <div className="flex h-full flex-col rounded-card border border-line bg-surface p-6 md:p-8">
                                            <div className="mb-6 flex items-center gap-4">
                                                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-card bg-brand-600 text-white">
                                                    <Compass size={28} aria-hidden="true" />
                                                </div>
                                                <h3 className="font-display text-h3 font-semibold text-ink">{tAbout('visionMission.visionTitle')}</h3>
                                            </div>
                                            {/* 1 kolom saat kartu Visi berbagi lebar dengan Misi (md+), 2 kolom saat kartu selebar penuh (sm). auto-rows-fr: tinggi poin seragam. */}
                                            <ul className="grid flex-1 auto-rows-fr grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-3">
                                                {VISION_ITEMS.map((key, idx) => (
                                                    <li key={key} className="flex flex-col gap-2 rounded-card border border-line bg-white px-4 py-3">
                                                        <div className="flex items-center gap-3">
                                                            <span className="text-sm font-bold text-brand-600" aria-hidden="true">0{idx + 1}</span>
                                                            <span className="font-display font-semibold text-ink">{tAbout(`visionMission.visionItems.${key}`)}</span>
                                                        </div>
                                                        <p className="text-sm leading-relaxed text-body">{tAbout(`visionMission.visionDesc.${key}`)}</p>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        {/* MISI */}
                                        <div className="flex h-full flex-col rounded-card border border-line bg-surface p-6 md:p-8">
                                            <div className="mb-6 flex items-center gap-4">
                                                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-card bg-ink text-white">
                                                    <Target size={28} aria-hidden="true" />
                                                </div>
                                                <h3 className="font-display text-h3 font-semibold text-ink">{tAbout('visionMission.missionTitle')}</h3>
                                            </div>
                                            <ol className="flex-1 space-y-4">
                                                {MISSION_ITEMS.map((key, idx) => (
                                                    <li key={key} className="flex gap-3 text-base leading-relaxed text-body">
                                                        <span className="mt-0.5 text-sm font-bold text-brand-600" aria-hidden="true">0{idx + 1}</span>
                                                        <span>{tAbout(`visionMission.${key}`)}</span>
                                                    </li>
                                                ))}
                                            </ol>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* 3. OUR VALUES (LINGKARAN) */}
                            {activeTab === 'value' && (
                                <div className={`${panelClass} max-w-5xl mx-auto`}>
                                    <SectionHeading title={tAbout('value.title')} />

                                    <ul className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10 sm:gap-x-8">
                                        {VALUES.map(({ key, icon: Icon }) => (
                                            <li key={key} className="flex flex-col items-center text-center">
                                                <div className="flex aspect-square w-full max-w-[9rem] sm:max-w-[10rem] lg:max-w-[11rem] flex-col items-center justify-center gap-3 rounded-full border-2 border-brand-600/25 bg-white shadow-card transition-colors duration-300 hover:border-brand-600">
                                                    <Icon className="h-9 w-9 sm:h-10 sm:w-10 text-brand-600" aria-hidden="true" />
                                                    <h3 className="px-3 font-display text-sm sm:text-base font-semibold text-ink leading-tight">
                                                        {tAbout(`value.${key}`)}
                                                    </h3>
                                                </div>
                                                <p className="mt-5 max-w-[15rem] text-sm leading-relaxed text-body">
                                                    {tAbout(`value.${key}Desc`)}
                                                </p>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            {/* 4. TEAM & UNIT BISNIS */}
                            {activeTab === 'team' && (
                                <div className={`${panelClass} max-w-5xl mx-auto`}>
                                    <SectionHeading title={tAbout('team.title')} subtitle={tAbout('team.subtitle')} />

                                    <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                        {TEAM_UNITS.map((unit) => (
                                            <li key={unit.key} className="flex h-full flex-col items-center text-center p-6 md:p-8 border border-line rounded-card shadow-card bg-white">
                                                <div className="mb-6 inline-flex items-center justify-center w-16 h-16 rounded-card bg-brand-50 text-brand-600">
                                                    <Building2 size={32} aria-hidden="true" />
                                                </div>
                                                <h3 className="font-display text-h4 font-semibold text-ink mb-4">{unit.name}</h3>
                                                <div className="w-10 h-1 bg-brand-600/40 mx-auto mb-4" aria-hidden="true"></div>
                                                <p className="text-muted text-sm font-medium">{tAbout(`team.units.${unit.key}`)}</p>
                                            </li>
                                        ))}
                                    </ul>

                                    <p className="text-muted text-xs tracking-[0.14em] font-semibold border-t border-line pt-8 text-center uppercase">
                                        {tAbout('team.comingSoon')}
                                    </p>
                                </div>
                            )}

                            {/* 5. LISENSI BISNIS */}
                            {activeTab === 'lisensi' && (
                                <div className={`${panelClass} max-w-6xl mx-auto`}>
                                    <SectionHeading title={tAbout('license.title')} subtitle={tAbout('license.subtitle')} />

                                    <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                        {LICENSES.map((company) => (
                                            <li key={company.name} className="flex h-full flex-col p-6 md:p-8 bg-surface rounded-card border border-line text-left">
                                                <div className="w-16 h-16 bg-white rounded-card shadow-card flex items-center justify-center mb-6 text-brand-600">
                                                    <ShieldCheck size={32} aria-hidden="true" />
                                                </div>

                                                <h3 className="font-display text-h4 font-semibold text-ink mb-6">
                                                    {company.name}
                                                </h3>

                                                <dl className="space-y-5">
                                                    {company.items.map((lic) => (
                                                        <div key={lic.detail} className="flex gap-4">
                                                            <div className="mt-1.5 w-2 h-2 rounded-full bg-brand-600 flex-shrink-0" aria-hidden="true" />
                                                            <div>
                                                                <dt className="text-xs font-semibold uppercase text-muted tracking-[0.08em] mb-1">
                                                                    {tAbout(`license.${lic.label}`)}{lic.suffix}
                                                                </dt>
                                                                <dd className="text-sm font-semibold text-ink">{lic.detail}</dd>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </dl>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            <PartnersSection />

            <ContactSection />

            </main>

            <Footer />
        </div>
    )
}

/** Membaca ?tab= dari URL. Butuh Suspense karena useSearchParams. */
function AboutContentFromParams() {
    const searchParams = useSearchParams()
    return <AboutContent tabParam={searchParams.get('tab')} />
}

// Fallback merender konten yang sama dengan tab default, sehingga HTML statis tetap berisi
// konten halaman (SEO dan tanpa JS). Setelah hidrasi, tab mengikuti parameter URL.
export default function AboutPage() {
    return (
        <Suspense fallback={<AboutContent tabParam={null} />}>
            <AboutContentFromParams />
        </Suspense>
    )
}
