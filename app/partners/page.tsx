'use client'

import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import PartnerGrid from "@/components/partner-grid"
import ContactSection from "@/components/contact-section"
import { partnerCategories } from "@/data/partners"
import { useTranslations } from 'next-intl';

export default function PartnersPage() {
    const tPartners = useTranslations('Partners');

    return (

        <main className="min-h-screen bg-white">
            <Navbar />

            {/* HEADER SECTION WITH BACKGROUND IMAGE */}
            <header className="relative min-h-[500px] flex items-center justify-center overflow-hidden">
                {/* Background Image with Fixed Effect */}
                <div
                    className="absolute inset-0 bg-cover bg-center bg-fixed z-0"
                    style={{
                        backgroundImage: `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?q=80&w=2000')`
                    }}
                />

                {/* Glow Effect biar makin mewah */}
                <div className="absolute top-0 right-0 w-96 h-96 bg-red-600/20 blur-[120px] rounded-full z-1"></div>
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-red-600/10 blur-[120px] rounded-full z-1"></div>

                <div className="container mx-auto px-6 relative z-10 text-center pt-20">
                    <h1 className="text-4xl sm:text-5xl md:text-7xl font-black text-white mb-6 capitalize italic tracking-tighter">
                        {tPartners('title')} <span className="text-red-600">{tPartners('titleHighlight')}</span>
                    </h1>
                    <div className="w-24 h-2 bg-red-600 mx-auto mb-8 rounded-full shadow-[0_0_20px_rgba(220,38,38,0.5)]"></div>
                    <p className="text-gray-200 max-w-2xl mx-auto font-bold text-lg md:text-xl leading-relaxed italic drop-shadow-lg">
                        {tPartners('description')}
                    </p>
                </div>
            </header>

            {/* MAIN CONTENT: satu section per kategori, dengan anchor untuk panel navbar */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20 space-y-20 md:space-y-28">
                {partnerCategories.map((category) => (
                    <section
                        key={category.key}
                        id={category.anchor}
                        aria-labelledby={`${category.anchor}-title`}
                        className="scroll-mt-28"
                    >
                        <div className="flex items-center gap-4 mb-10 md:mb-12">
                            <div className="h-10 w-2 bg-red-600 rounded-full" aria-hidden="true"></div>
                            <h2
                                id={`${category.anchor}-title`}
                                className="text-2xl md:text-3xl font-black text-gray-900 capitalize tracking-[0.2em] italic"
                            >
                                {tPartners(`categories.${category.key}`)}
                            </h2>
                        </div>
                        <PartnerGrid partners={category.partners} />
                    </section>
                ))}
            </div>

            <ContactSection />

            <Footer />
        </main>


    )
}
