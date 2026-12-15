'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { useSearchParams } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { Suspense } from 'react'
import PartnersSection from "@/components/partners-section"
import ContactSection from "@/components/contact-section"

function BusinessContent() {
    const [activeTab, setActiveTab] = useState('konstruksi')
    const searchParams = useSearchParams()
    const tBusiness = useTranslations('Business')

    const businessTabs = [
        { id: 'konstruksi', label: tBusiness('units.construction.title') },
        { id: 'agrobisnis', label: tBusiness('units.agribusiness.title') },
        { id: 'perdagangan', label: tBusiness('units.trading.title') },
        { id: 'kesehatan', label: tBusiness('units.healthcare.title') },
    ]

    useEffect(() => {
        const type = searchParams.get('type')
        if (type) {
            setActiveTab(type) // Ini bakal otomatis ganti tab sesuai parameter URL
        }
    }, [searchParams])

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

                    {/* Teks di Atas Gambar */}
                    <div className="relative z-10 px-6">
                        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white  capitalize">
                            {tBusiness('title')}
                        </h1>
                    </div>
                </div>

                {/* KONTEN PUTIH (OVERLAP) */}
                <div className="relative z-20 -mt-16 md:-mt-32 p-4 md:p-8 flex justify-center">
                    <div className="bg-white border border-line rounded-card shadow-raised w-full md:w-[85%] max-w-6xl p-6 md:p-12 relative overflow-hidden">
                        {/* Divider merah mengikuti lebar box putih */}
                        <div className="absolute top-0 left-0 w-full h-1 bg-brand-600" aria-hidden="true"></div>

                        {/* TAB NAVIGATION */}
                        <div className="flex flex-wrap justify-center gap-3 mb-12">
                            {businessTabs.map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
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
                        <div className="min-h-[450px] transition-all duration-500">

                            {/* 1. KONSTRUKSI */}
                            {activeTab === 'konstruksi' && (
                                <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
                                        <div className="space-y-6">
                                            <h2 className="font-display text-h2 font-bold text-ink">
                                                {tBusiness('units.construction.heading')}
                                            </h2>
                                            <p className="text-body leading-relaxed text-lg">
                                                Divisi konstruksi <span className="text-brand-600 font-bold">WIFACORP</span> memiliki spesialisasi dalam pengadaan barang dan jasa konstruksi berkualitas tinggi. Kami mengintegrasikan teknologi terkini dengan manajemen proyek yang disiplin untuk menghasilkan bangunan yang kokoh dan estetis.
                                            </p>
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                                                {[tBusiness('units.construction.item1'), tBusiness('units.construction.item2'), tBusiness('units.construction.item3'), tBusiness('units.construction.item4')].
                                                    map((item, idx) => (
                                                        <div key={idx} className="flex items-center gap-3 bg-surface p-4 rounded-control border border-line">
                                                            <div className="w-2 h-2 shrink-0 bg-brand-600 rounded-full" aria-hidden="true"></div>
                                                            <span className="font-semibold text-ink text-sm">{item}</span>
                                                        </div>
                                                    ))}
                                            </div>
                                        </div>
                                        <div className="relative">
                                                                                        <div className="relative h-[320px] md:h-[400px] rounded-card overflow-hidden bg-surface">
                                                <Image
                                                    src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=1000"
                                                    alt="Konstruksi Wifa"
                                                    fill
                                                    sizes="(min-width: 768px) 50vw, 100vw"
                                                    className="object-cover"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* 2. AGROBISNIS */}
                            {activeTab === 'agrobisnis' && (
                                <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
                                        <div className="relative h-[320px] md:h-[400px] rounded-card overflow-hidden bg-surface order-last md:order-first">
                                            <Image
                                                src="https://images.unsplash.com/photo-1500651230702-0e2d8a49d4ad?q=80&w=1000"
                                                alt="Agrobisnis Wifa"
                                                fill
                                                className="object-cover"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 to-transparent flex items-end p-6 md:p-8">
                                                <p className="font-display text-white font-semibold text-h4">{tBusiness('units.agribusiness.imageCaption')}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="space-y-6">
                                            <h2 className="font-display text-h2 font-bold text-ink">
                                                {tBusiness('units.agribusiness.heading')}
                                            </h2>
                                            <p className="text-body leading-relaxed text-lg">
                                                Melalui pendekatan agrikultur modern, kami mengelola komoditas unggulan yang mendukung ekonomi lokal dan nasional. Fokus kami adalah pada efisiensi rantai pasok dan kualitas hasil bumi yang kompetitif untuk pasar domestik maupun industri.
                                            </p>
                                            <div className="bg-navy-950 p-6 md:p-8 rounded-card text-white">
                                                <h4 className="text-brand-400 text-xs font-semibold uppercase tracking-[0.14em] mb-2">{tBusiness('units.agribusiness.coreFocusLabel')}
                                                </h4>
                                                <p className="text-white/80">Pengelolaan Lahan Produktif, Distribusi Komoditas Utama, dan Implementasi Teknologi Tani Modern.</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* 3. MATERIAL SUPPLIER */}
                            {activeTab === 'perdagangan' && (
                                <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 text-center">
                                    <h2 className="font-display text-h2 font-bold text-ink mb-8">
                                        {tBusiness('units.trading.heading')}
                                    </h2>
                                    <div className="max-w-4xl mx-auto bg-surface p-6 md:p-12 rounded-card border border-line">
                                        <p className="font-display text-h3 font-medium text-ink mb-8">
                                            "Menyediakan akses material berkualitas tinggi dan solusi pengadaan barang yang efisien untuk mendukung skala bisnis nasional."
                                        </p>
                                        <div className="flex flex-wrap justify-center gap-3">
                                            {[tBusiness('units.trading.tag1'), tBusiness('units.trading.tag2'), tBusiness('units.trading.tag3'), tBusiness('units.trading.tag4')]
                                                .map((tag, i) => (
                                                    <span key={i} className="px-4 py-2 bg-white rounded-control text-ink font-semibold text-sm border border-line">
                                                        #{tag}
                                                    </span>
                                                ))}
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* 4. KESEHATAN */}
                            {activeTab === 'kesehatan' && (
                                <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
                                    <div className="max-w-4xl mx-auto text-center space-y-8">
                                        <h2 className="font-display text-h2 font-bold text-ink">
                                            PT <span className="text-brand-600">  WIFACORP </span> Medistra Nusantara
                                        </h2>
                                        <p className="text-body leading-relaxed text-lg">
                                            Divisi kesehatan kami berfokus pada penyediaan alat kesehatan dan layanan medis yang kredibel. Kami berkomitmen untuk meningkatkan kualitas hidup masyarakat melalui distribusi produk medis yang standar internasional.
                                        </p>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                                            {[
                                                { title: tBusiness('units.healthcare.box1Title'), desc: tBusiness('units.healthcare.box1Desc') },
                                                { title: tBusiness('units.healthcare.box2Title'), desc: tBusiness('units.healthcare.box2Desc') },
                                                { title: tBusiness('units.healthcare.box3Title'), desc: tBusiness('units.healthcare.box3Desc') },
                                            ].map((box, i) => (
                                                <div key={i} className="h-full p-6 md:p-8 bg-white border border-line border-t-4 border-t-brand-600 shadow-card rounded-card text-left">
                                                    <h4 className="font-display text-h4 font-semibold text-ink mb-2">{box.title}</h4>
                                                    <p className="text-sm leading-relaxed text-body">{box.desc}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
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

export default function BusinessPage() {
    return (
        <Suspense fallback={null}>
            <BusinessContent />
        </Suspense>
    )
}