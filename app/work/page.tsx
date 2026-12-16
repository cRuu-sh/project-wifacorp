'use client'

import { useTranslations } from 'next-intl'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import PartnersSection from '@/components/partners-section'
import ContactSection from '@/components/contact-section'
import PageHero from '@/components/page-hero'
import { accentBarClass, eyebrowClass, sectionTitleClass } from '@/lib/ui'
import { recentWorks } from '@/data/works'

export default function WorkPage() {
    const t = useTranslations('Work');
    const tNav = useTranslations('Navbar');

    return (
        <div className="bg-white min-h-screen text-ink">
            <Navbar />
            <main id="main-content" tabIndex={-1} className="focus:outline-none">

            <PageHero
                title={t('heroTitle')}
                subtitle={t('heroSubtitle')}
                crumb={tNav('projects')}
                image={{ src: '/portofolio-2.jpg' }}
            />

            {/* DAFTAR PEKERJAAN: maksimal 12, urut terbaru ke terlama (data/works.ts) */}
            <section aria-labelledby="work-list-title" className="bg-white py-section md:py-section-lg">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12 md:mb-16">
                        <h2 id="work-list-title" className={sectionTitleClass}>
                            {t('sectionTitle')}
                        </h2>
                        <div className={`${accentBarClass} mx-auto mt-4`} aria-hidden="true" />
                        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-body">
                            {t('sectionDesc')}
                        </p>
                    </div>

                    {/* 12 item: 1 / 2 / 3 kolom tanpa item yatim; auto-rows-fr menyeragamkan tinggi kartu antar baris. */}
                    <ul className="grid auto-rows-fr grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3">
                        {recentWorks.map((item) => (
                            <li key={item.key} className="flex h-full flex-col rounded-card border border-line bg-white p-6 md:p-7 shadow-card transition-colors duration-200 hover:border-brand-600">
                                <p className={eyebrowClass}>
                                    {t('packages', { count: item.packages })}
                                </p>
                                <h3 className="mt-3 font-display text-h4 font-semibold text-ink">
                                    {t(`items.${item.key}`)}
                                </h3>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            <PartnersSection />

            <ContactSection />

            </main>

            <Footer />
        </div>
    )
}
