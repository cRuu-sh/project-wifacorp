'use client'

import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import PartnerGrid from "@/components/partner-grid"
import ContactSection from "@/components/contact-section"
import PageHero from "@/components/page-hero"
import { partnerCategories } from "@/data/partners"
import { useTranslations } from 'next-intl';

export default function PartnersPage() {
    const tPartners = useTranslations('Partners');
    const tNav = useTranslations('Navbar');

    return (

        <div className="min-h-screen bg-white">
            <Navbar />
            <main id="main-content" tabIndex={-1} className="focus:outline-none">

            <PageHero
                title={<>{tPartners('title')} <span className="text-brand-400">{tPartners('titleHighlight')}</span></>}
                subtitle={tPartners('description')}
                crumb={tNav('partners')}
            />

            {/* MAIN CONTENT: satu section per kategori, dengan anchor untuk panel navbar */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-section md:py-section-lg space-y-16 md:space-y-24">
                {partnerCategories.map((category) => (
                    <section
                        key={category.key}
                        id={category.anchor}
                        aria-labelledby={`${category.anchor}-title`}
                        className="scroll-mt-[calc(var(--nav-height)+2rem)]"
                    >
                        <div className="flex items-center gap-4 mb-10 md:mb-12">
                            <div className="h-8 w-1 bg-brand-600 rounded-full" aria-hidden="true"></div>
                            <h2
                                id={`${category.anchor}-title`}
                                className="font-display text-h3 font-semibold text-ink"
                            >
                                {tPartners(`categories.${category.key}`)}
                            </h2>
                        </div>
                        <PartnerGrid partners={category.partners} />
                    </section>
                ))}
            </div>

            <ContactSection />

            </main>

            <Footer />
        </div>


    )
}
