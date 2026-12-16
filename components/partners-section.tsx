'use client'

import Link from 'next/link'
import { useTranslations } from 'next-intl'
import { ArrowRight } from 'lucide-react'
import PartnerGrid from '@/components/partner-grid'
import { featuredPartners } from '@/data/partners'
import { accentBarClass, buttonClass, sectionTitleClass } from '@/lib/ui'

export default function PartnersSection() {
    const t = useTranslations('Partners')

    return (
        <section id="partner" className="scroll-mt-(--nav-height) border-t border-line bg-white py-section md:py-section-lg">
            <div className="mx-auto max-w-7xl px-4 sm:px-6">
                <div className="mb-12 text-center md:mb-16">
                    <h2 className={`mb-4 ${sectionTitleClass}`}>
                        {t('title')} <span>{t('titleHighlight')}</span>
                    </h2>
                    <div className={`${accentBarClass} mx-auto mb-6`} aria-hidden="true" />
                    <p className="mx-auto max-w-2xl text-lg leading-relaxed text-body">
                        {t('description')}
                    </p>
                </div>

                <div className="mx-auto mb-12 max-w-6xl md:mb-16">
                    <PartnerGrid partners={featuredPartners} />
                </div>

                <div className="flex justify-center">
                    <Link
                        href="/partners"
                        className={buttonClass('secondary', 'group')}
                    >
                        {t('cta')}
                        <ArrowRight size={16} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1" />
                    </Link>
                </div>
            </div>
        </section>
    )
}
