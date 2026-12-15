'use client'

import { useTranslations } from 'next-intl'
import { CalendarDays, MapPin } from 'lucide-react'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import PartnersSection from '@/components/partners-section'
import ContactSection from '@/components/contact-section'
import { workCategories, totalPackages, firstYear, formatYears } from '@/data/works'

// Kolom grid per jumlah item: tanpa item yatim di setiap breakpoint.
const GRID_COLS: Record<number, string> = {
    1: '',
    2: 'sm:grid-cols-2',
    3: 'md:grid-cols-3',
    4: 'sm:grid-cols-2 lg:grid-cols-4',
    6: 'sm:grid-cols-2 lg:grid-cols-3',
}
const gridCols = (n: number) => GRID_COLS[n] ?? 'sm:grid-cols-2 lg:grid-cols-3'

export default function WorkPage() {
    const t = useTranslations('Work');

    return (
        <main className="bg-white min-h-screen text-slate-900">
            <Navbar />

            {/* HERO SECTION - Background */}
            <section className="relative h-[70vh] w-full overflow-hidden">

                {/* Static Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#0a1128] via-[#0d1a3a] to-[#0a1128]" />
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(227,30,36,0.12)_0%,_transparent_55%)]" />
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_rgba(227,30,36,0.08)_0%,_transparent_55%)]" />

                {/* Teks Hero Center */}
                <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6 pt-16">
                    <h1 className="text-white text-5xl sm:text-6xl md:text-8xl font-black italic tracking-tighter capitalize">
                        {t('heroTitle')}
                    </h1>
                    <p className="mt-6 max-w-2xl text-base md:text-lg font-medium leading-relaxed text-white/80">
                        {t('heroSubtitle', { since: firstYear })}
                    </p>
                </div>
            </section>

            {/* DAFTAR PEKERJAAN */}
            <section aria-labelledby="work-list-title" className="bg-white py-20 md:py-28">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-14 md:mb-20">
                        <h2 id="work-list-title" className="text-4xl md:text-5xl font-black text-gray-900 capitalize italic tracking-tighter">
                            {t('sectionTitle')}
                        </h2>
                        <div className="mx-auto mt-5 h-1.5 w-24 bg-red-600" aria-hidden="true" />
                        <p className="mt-6 text-base md:text-lg font-medium text-gray-600">
                            {t('sectionDesc', { total: totalPackages })}
                        </p>
                    </div>

                    <div className="space-y-16 md:space-y-20">
                        {workCategories.map((category) => (
                            <section key={category.key} aria-labelledby={`work-${category.key}`}>
                                <div className="flex items-center gap-4 mb-8 md:mb-10">
                                    <div className="h-10 w-2 bg-red-600 rounded-full" aria-hidden="true"></div>
                                    <h3
                                        id={`work-${category.key}`}
                                        className="text-2xl md:text-3xl font-black text-gray-900 capitalize tracking-tight italic"
                                    >
                                        {t(`categories.${category.key}`)}
                                    </h3>
                                </div>

                                <ul className={`grid grid-cols-1 gap-4 md:gap-6 ${gridCols(category.items.length)}`}>
                                    {category.items.map((item) => (
                                        <li key={item.key} className="flex h-full flex-col rounded-2xl border border-slate-200 bg-slate-50 p-6 md:p-7 transition-colors duration-300 hover:border-red-600">
                                            <p className="text-xs font-bold uppercase tracking-[0.12em] text-red-600">
                                                {t('packages', { count: item.packages })}
                                            </p>
                                            <h4 className="mt-3 text-lg font-black leading-snug text-gray-900">
                                                {t(`items.${item.key}`)}
                                            </h4>
                                            <dl className="mt-auto pt-6 space-y-2 text-sm font-medium text-slate-600">
                                                {item.location && (
                                                    <div className="flex items-start gap-2">
                                                        <dt>
                                                            <MapPin size={16} className="mt-0.5 shrink-0 text-slate-400" aria-hidden="true" />
                                                            <span className="sr-only">{t('locationLabel')}</span>
                                                        </dt>
                                                        <dd>{item.location}</dd>
                                                    </div>
                                                )}
                                                <div className="flex items-start gap-2">
                                                    <dt>
                                                        <CalendarDays size={16} className="mt-0.5 shrink-0 text-slate-400" aria-hidden="true" />
                                                        <span className="sr-only">{t('yearLabel')}</span>
                                                    </dt>
                                                    <dd>{formatYears(item.years)}</dd>
                                                </div>
                                            </dl>
                                        </li>
                                    ))}
                                </ul>
                            </section>
                        ))}
                    </div>
                </div>
            </section>

            <PartnersSection />

            <ContactSection />

            <Footer />
        </main>
    )
}
