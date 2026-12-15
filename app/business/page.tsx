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
                        <h1 className="text-4xl md:text-6xl font-black tracking-tighter text-white drop-shadow-2xl capitalize italic">
                            {tBusiness('title')}
                        </h1>
                    </div>
                </div>

                {/* KONTEN PUTIH (OVERLAP) */}
                <div className="relative z-20 -mt-16 md:-mt-32 p-4 md:p-8 flex justify-center">
                    <div className="bg-white border border-gray-100 rounded-[2.5rem] shadow-2xl w-full md:w-[85%] max-w-6xl p-6 md:p-12 relative overflow-hidden">
                        {/* Divider merah mengikuti lebar box putih */}
                        <div className="absolute top-0 left-0 w-full h-2.5 bg-red-600"></div>

                        {/* TAB NAVIGATION */}
                        <div className="flex flex-wrap justify-center gap-3 mb-12">
                            {businessTabs.map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`px-4 py-2.5 md:px-8 md:py-3 rounded-full font-black text-[10px] md:text-xs capitalize tracking-widest transition-all duration-300 ${activeTab === tab.id
                                        ? 'bg-red-600 text-white shadow-lg shadow-red-600/30 scale-105'
                                        : 'bg-gray-700 text-white hover:bg-red-600'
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
                                            <h2 className="text-3xl md:text-4xl font-black text-gray-900 capitalize italic border-l-8 border-red-600 pl-6 leading-tight">
                                                {tBusiness('units.construction.heading')}
                                            </h2>
                                            <p className="text-gray-600 leading-relaxed text-lg font-medium text-justify">
                                                Divisi konstruksi <span className="text-red-600 font-bold">WIFACORP</span> memiliki spesialisasi dalam pengadaan barang dan jasa konstruksi berkualitas tinggi. Kami mengintegrasikan teknologi terkini dengan manajemen proyek yang disiplin untuk menghasilkan bangunan yang kokoh dan estetis.
                                            </p>
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                                                {[tBusiness('units.construction.item1'), tBusiness('units.construction.item2'), tBusiness('units.construction.item3'), tBusiness('units.construction.item4')].
                                                    map((item, idx) => (
                                                        <div key={idx} className="flex items-center gap-3 bg-gray-50 p-4 rounded-xl border-b-2 border-gray-200">
                                                            <div className="w-2 h-2 bg-red-600 rounded-full"></div>
                                                            <span className="font-black text-gray-800 italic text-sm capitalize tracking-tighter">{item}</span>
                                                        </div>
                                                    ))}
                                            </div>
                                        </div>
                                        <div className="relative group">
                                            <div className="absolute -inset-4 bg-red-600/5 rounded-[3rem] blur-xl group-hover:bg-red-600/10 transition-all"></div>
                                            <div className="relative h-[400px] rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white">
                                                <Image
                                                    src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=1000"
                                                    alt="Konstruksi Wifa"
                                                    fill
                                                    className="object-cover group-hover:scale-110 transition-transform duration-700"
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
                                        <div className="relative h-[400px] rounded-[2.5rem] overflow-hidden shadow-2xl order-last md:order-first">
                                            <Image
                                                src="https://images.unsplash.com/photo-1500651230702-0e2d8a49d4ad?q=80&w=1000"
                                                alt="Agrobisnis Wifa"
                                                fill
                                                className="object-cover"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
                                                <p className="text-white font-black italic text-xl capitalize tracking-widest">{tBusiness('units.agribusiness.imageCaption')}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="space-y-6">
                                            <h2 className="text-3xl md:text-4xl font-black text-gray-900 capitalize italic border-l-8 border-red-600 pl-6">
                                                {tBusiness('units.agribusiness.heading')}
                                            </h2>
                                            <p className="text-gray-600 leading-relaxed text-lg font-medium text-justify">
                                                Melalui pendekatan agrikultur modern, kami mengelola komoditas unggulan yang mendukung ekonomi lokal dan nasional. Fokus kami adalah pada efisiensi rantai pasok dan kualitas hasil bumi yang kompetitif untuk pasar domestik maupun industri.
                                            </p>
                                            <div className="bg-gray-900 p-8 rounded-[2rem] text-white">
                                                <h4 className="text-red-600 font-black italic mb-2 capitalize tracking-widest">{tBusiness('units.agribusiness.coreFocusLabel')}
                                                </h4>
                                                <p className="font-medium italic text-gray-300">Pengelolaan Lahan Produktif, Distribusi Komoditas Utama, dan Implementasi Teknologi Tani Modern.</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* 3. MATERIAL SUPPLIER */}
                            {activeTab === 'perdagangan' && (
                                <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 text-center">
                                    <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-8 capitalize italic">
                                        {tBusiness('units.trading.heading')}
                                    </h2>
                                    <div className="max-w-4xl mx-auto bg-gray-50 p-12 rounded-[3rem] border-2 border-dashed border-gray-200">
                                        <p className="text-xl md:text-2xl text-gray-700 leading-relaxed font-bold italic mb-8">
                                            "Menyediakan akses material berkualitas tinggi dan solusi pengadaan barang yang efisien untuk mendukung skala bisnis nasional."
                                        </p>
                                        <div className="flex flex-wrap justify-center gap-6">
                                            {[tBusiness('units.trading.tag1'), tBusiness('units.trading.tag2'), tBusiness('units.trading.tag3'), tBusiness('units.trading.tag4')]
                                                .map((tag, i) => (
                                                    <span key={i} className="px-6 py-2 bg-white shadow-md rounded-full text-gray-900 font-black italic text-xs capitalize tracking-tighter border border-gray-100">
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
                                        <h2 className="text-4xl font-black text-gray-900 capitalize italic tracking-tighter">
                                            PT <span className="text-red-600">  WIFACORP </span> Medistra Nusantara
                                        </h2>
                                        <p className="text-gray-600 leading-relaxed text-lg font-medium">
                                            Divisi kesehatan kami berfokus pada penyediaan alat kesehatan dan layanan medis yang kredibel. Kami berkomitmen untuk meningkatkan kualitas hidup masyarakat melalui distribusi produk medis yang standar internasional.
                                        </p>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                                            {[
                                                { title: tBusiness('units.healthcare.box1Title'), desc: tBusiness('units.healthcare.box1Desc') },
                                                { title: tBusiness('units.healthcare.box2Title'), desc: tBusiness('units.healthcare.box2Desc') },
                                                { title: tBusiness('units.healthcare.box3Title'), desc: tBusiness('units.healthcare.box3Desc') },
                                            ].map((box, i) => (
                                                <div key={i} className="p-8 bg-white border-b-4 border-red-600 shadow-xl rounded-2xl hover:-translate-y-2 transition-transform duration-300">
                                                    <h4 className="text-2xl font-black text-gray-900 italic mb-2 capitalize tracking-tighter">{box.title}</h4>
                                                    <p className="text-sm text-gray-500 font-bold capitalize">{box.desc}</p>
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