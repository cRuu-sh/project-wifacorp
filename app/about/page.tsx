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
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 capitalize italic tracking-tight">
                {title}
            </h2>
            <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-red-600" aria-hidden="true" />
            {subtitle && (
                <p className="mx-auto mt-6 max-w-2xl text-base md:text-lg font-medium leading-relaxed text-gray-600">
                    {subtitle}
                </p>
            )}
        </div>
    )
}

function AboutContent() {
    const searchParams = useSearchParams()
    const [activeTab, setActiveTab] = useState<TabId>('our-story')
    const tAbout = useTranslations('About')

    const tabs: { id: TabId; label: string }[] = [
        { id: 'our-story', label: tAbout('tabs.story') },
        { id: 'visi-misi', label: tAbout('tabs.visionMission') },
        { id: 'value', label: tAbout('tabs.value') },
        { id: 'team', label: tAbout('tabs.team') },
        { id: 'lisensi', label: tAbout('tabs.license') },
    ]

    useEffect(() => {
        const tab = searchParams.get('tab')
        if (isTabId(tab)) {
            setActiveTab(tab)
        }
    }, [searchParams])

    const panelClass = 'animate-in fade-in slide-in-from-bottom-4 duration-700 space-y-12 md:space-y-16'

    return (
        <main className="min-h-screen bg-white">
            <Navbar />

            {/* BACKGROUND HERO WITH FIXED EFFECT */}
            <section className="relative w-full overflow-hidden">
                <div className="relative w-full min-h-[450px] md:h-[80vh] flex items-center justify-center text-center">

                    {/* Static Background */}
                    <div className="absolute inset-0 bg-gradient-to-br from-[#0a1128] via-[#0d1a3a] to-[#0a1128]" />
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(227,30,36,0.12)_0%,_transparent_55%)]" />
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_rgba(227,30,36,0.08)_0%,_transparent_55%)]" />

                    <div className="relative z-10 px-6 pt-20 md:pt-0">
                        <h1 className="text-3xl sm:text-4xl md:text-6xl font-black tracking-tighter text-white drop-shadow-2xl capitalize italic">
                            {tAbout('title')}
                        </h1>
                    </div>
                </div>

                {/* WHITE CONTENT BOX (OVERLAP) */}
                <div className="relative z-20 -mt-24 md:-mt-32 px-4 pb-4 md:px-8 md:pb-8 flex justify-center">
                    <div className="bg-white border border-gray-100 rounded-[2.5rem] shadow-2xl w-full md:w-[85%] max-w-6xl px-5 pb-10 pt-12 sm:px-8 md:p-12 relative overflow-hidden">
                        {/* Top Red Border Accent */}
                        <div className="absolute top-0 left-0 w-full h-2.5 bg-red-600"></div>

                        {/* TAB NAVIGATION */}
                        <div className="flex flex-wrap justify-center gap-2 md:gap-3 mb-12 md:mb-16">
                            {tabs.map((tab) => (
                                <button
                                    key={tab.id}
                                    type="button"
                                    onClick={() => setActiveTab(tab.id)}
                                    aria-pressed={activeTab === tab.id}
                                    className={`min-h-11 px-4 md:px-7 rounded-full font-black text-xs capitalize tracking-widest transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 ${activeTab === tab.id
                                        ? 'bg-red-600 text-white shadow-lg shadow-red-600/30'
                                        : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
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
                                        <div className="space-y-6 text-gray-600 leading-relaxed text-base md:text-lg font-medium text-left md:text-center">
                                            <p>
                                                {tAbout.rich('story.intro', {
                                                    brand: (chunks) => <span className="text-red-600 font-black">{chunks}</span>,
                                                })}
                                            </p>
                                            <p className="bg-gray-50 p-6 rounded-3xl border-l-4 border-gray-900 text-sm md:text-base text-left">
                                                {tAbout('story.clients')}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="space-y-12">
                                        <SectionHeading
                                            title={<>{tAbout('story.historyTitle')} <span className="text-red-600">{tAbout('story.historyHighlight')}</span></>}
                                        />

                                        <div className="relative max-w-5xl mx-auto">
                                            {/* Garis Tengah (Hanya muncul di Desktop) */}
                                            <div className="absolute left-1/2 -translate-x-1/2 h-full w-0.5 bg-gray-200 hidden md:block" aria-hidden="true"></div>

                                            <ol className="space-y-8 md:space-y-12">
                                                {TIMELINE.map((year, idx) => (
                                                    <li key={year} className={`relative flex items-stretch justify-between w-full ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>

                                                        {/* Sisi Kosong untuk Spacer di Desktop */}
                                                        <div className="hidden md:block md:w-[45%]" aria-hidden="true"></div>

                                                        {/* Dot di Tengah */}
                                                        <div className="absolute left-1/2 top-8 -translate-x-1/2 w-4 h-4 rounded-full bg-white border-4 border-red-600 z-10 hidden md:block shadow-sm" aria-hidden="true"></div>

                                                        {/* Konten Card */}
                                                        <div className="relative w-full md:w-[45%] pl-8 md:pl-0">
                                                            {/* Garis Vertikal Mobile */}
                                                            <div className="absolute left-[7px] top-0 h-full w-0.5 bg-gray-200 md:hidden" aria-hidden="true"></div>
                                                            {/* Dot Mobile */}
                                                            <div className="absolute left-0 top-8 w-4 h-4 rounded-full bg-white border-4 border-red-600 z-10 md:hidden" aria-hidden="true"></div>

                                                            <div className={`h-full p-6 rounded-3xl bg-white border border-gray-100 shadow-sm ${idx % 2 === 0 ? 'md:text-left' : 'md:text-right'}`}>
                                                                <h3 className="text-3xl font-black text-red-600 italic tracking-tighter mb-3">
                                                                    {year}
                                                                </h3>
                                                                <p className="text-gray-600 font-medium leading-relaxed text-sm md:text-base">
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
                                        <div className="flex h-full flex-col rounded-3xl border border-gray-100 bg-gray-50 p-6 md:p-8">
                                            <div className="mb-6 flex items-center gap-4">
                                                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-red-600 text-white">
                                                    <Compass size={28} strokeWidth={1.75} aria-hidden="true" />
                                                </div>
                                                <h3 className="text-2xl font-black text-gray-900 italic capitalize">{tAbout('visionMission.visionTitle')}</h3>
                                            </div>
                                            <ul className="grid flex-1 grid-cols-1 sm:grid-cols-2 gap-3">
                                                {VISION_ITEMS.map((key, idx) => (
                                                    <li key={key} className="flex min-h-16 items-center gap-3 rounded-2xl border border-gray-100 bg-white px-4 py-3">
                                                        <span className="text-sm font-black text-red-600" aria-hidden="true">0{idx + 1}</span>
                                                        <span className="font-black text-gray-900">{tAbout(`visionMission.visionItems.${key}`)}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        {/* MISI */}
                                        <div className="flex h-full flex-col rounded-3xl border border-gray-100 bg-gray-50 p-6 md:p-8">
                                            <div className="mb-6 flex items-center gap-4">
                                                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gray-900 text-white">
                                                    <Target size={28} strokeWidth={1.75} aria-hidden="true" />
                                                </div>
                                                <h3 className="text-2xl font-black text-gray-900 italic capitalize">{tAbout('visionMission.missionTitle')}</h3>
                                            </div>
                                            <ol className="flex-1 space-y-4">
                                                {MISSION_ITEMS.map((key, idx) => (
                                                    <li key={key} className="flex gap-3 text-sm md:text-base font-medium leading-relaxed text-gray-600">
                                                        <span className="mt-0.5 text-sm font-black text-red-600" aria-hidden="true">0{idx + 1}</span>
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
                                                <div className="flex aspect-square w-full max-w-[9rem] sm:max-w-[10rem] lg:max-w-[11rem] flex-col items-center justify-center gap-3 rounded-full border-2 border-red-600/25 bg-white shadow-sm transition-colors duration-300 hover:border-red-600">
                                                    <Icon className="h-9 w-9 sm:h-10 sm:w-10 text-red-600" strokeWidth={1.5} aria-hidden="true" />
                                                    <h3 className="px-3 text-sm sm:text-base font-black text-gray-900 capitalize leading-tight">
                                                        {tAbout(`value.${key}`)}
                                                    </h3>
                                                </div>
                                                <p className="mt-5 max-w-[15rem] text-sm leading-relaxed font-medium text-gray-600">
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
                                            <li key={unit.key} className="flex h-full flex-col items-center text-center p-6 md:p-8 border border-gray-100 rounded-3xl shadow-sm bg-white">
                                                <div className="mb-6 inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-red-50 text-red-600">
                                                    <Building2 size={32} strokeWidth={1.75} aria-hidden="true" />
                                                </div>
                                                <h3 className="text-lg font-black text-gray-900 leading-tight mb-4">{unit.name}</h3>
                                                <div className="w-10 h-1 bg-red-600/40 mx-auto mb-4" aria-hidden="true"></div>
                                                <p className="text-gray-500 text-sm font-bold">{tAbout(`team.units.${unit.key}`)}</p>
                                            </li>
                                        ))}
                                    </ul>

                                    <p className="text-gray-400 text-xs tracking-[0.2em] font-black border-t border-gray-100 pt-8 text-center uppercase">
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
                                            <li key={company.name} className="flex h-full flex-col p-6 md:p-8 bg-gray-50 rounded-3xl border border-gray-100 text-left">
                                                <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-6 text-red-600">
                                                    <ShieldCheck size={32} strokeWidth={1.5} aria-hidden="true" />
                                                </div>

                                                <h3 className="font-black text-gray-900 text-lg mb-6 tracking-tight leading-tight">
                                                    {company.name}
                                                </h3>

                                                <dl className="space-y-5">
                                                    {company.items.map((lic) => (
                                                        <div key={lic.detail} className="flex gap-4">
                                                            <div className="mt-1.5 w-2 h-2 rounded-full bg-red-600 flex-shrink-0" aria-hidden="true" />
                                                            <div>
                                                                <dt className="text-xs font-bold text-gray-500 tracking-wide mb-1">
                                                                    {tAbout(`license.${lic.label}`)}{lic.suffix}
                                                                </dt>
                                                                <dd className="text-sm font-bold text-gray-700">{lic.detail}</dd>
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
            </section>

            <PartnersSection />

            <ContactSection />

            <Footer />
        </main>
    )
}

export default function AboutPage() {
    return (
        <Suspense fallback={null}>
            <AboutContent />
        </Suspense>
    )
}
