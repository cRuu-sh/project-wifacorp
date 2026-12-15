'use client'

import Link from 'next/link'
import { useTranslations } from 'next-intl'
import { ArrowRight } from 'lucide-react'
import PartnerGrid from '@/components/partner-grid'
import { featuredPartners } from '@/data/partners'

export default function PartnersSection() {
    const t = useTranslations('Partners')

    return (
        <section id="partner" className="scroll-mt-24 border-t border-gray-100 bg-white py-20 md:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6">
                <div className="mb-12 text-center md:mb-16">
                    <h2 className="mb-6 text-4xl font-black capitalize italic leading-none tracking-tighter text-gray-900 md:text-5xl">
                        {t('title')} <span>{t('titleHighlight')}</span>
                    </h2>
                    <div className="mx-auto mb-8 h-1.5 w-24 bg-red-600" />
                    <p className="mx-auto max-w-2xl text-lg font-medium leading-relaxed text-gray-500">
                        {t('description')}
                    </p>
                </div>

                <div className="mx-auto mb-12 max-w-6xl md:mb-16">
                    <PartnerGrid partners={featuredPartners} />
                </div>

                <div className="flex justify-center">
                    <Link
                        href="/partners"
                        className="group inline-flex min-h-12 items-center gap-3 rounded-xl bg-gray-900 px-10 text-xs font-black uppercase tracking-[0.2em] text-white transition-colors duration-300 hover:bg-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
                    >
                        {t('cta')}
                        <ArrowRight size={16} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                </div>
            </div>
        </section>
    )
}
