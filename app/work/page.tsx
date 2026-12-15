'use client'

import { useState, useMemo, useEffect } from 'react'
import { useTranslations } from 'next-intl'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import PartnersSection from '@/components/partners-section'
import ContactSection from '@/components/contact-section'
import { allProjectsData } from '@/data/projectsData'


export default function WorkHistory() {
    const t = useTranslations('Work');

    // --- 1. DEKLARASI STATE DULU (Ini fondasi) ---
    const [showAll, setShowAll] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedYear, setSelectedYear] = useState("All");
    const itemsPerPage = 10;

    // --- 2. LOGIC FILTER (Supaya filteredProjects tercipta) ---
    const availableYears = useMemo(() => {
        const years = allProjectsData.map(p => p.year);
        return ["All", ...Array.from(new Set(years))].sort((a, b) => b.localeCompare(a));
    }, []);

    const filteredProjects = useMemo(() => {
        return allProjectsData.filter(project => {
            const matchesSearch =
                project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                project.company.toLowerCase().includes(searchTerm.toLowerCase());

            const matchesYear = selectedYear === "All" || project.year === selectedYear;

            return matchesSearch && matchesYear;
        })
            .sort((a, b) => Number(b.year) - Number(a.year));
    }, [searchTerm, selectedYear]);

    // --- 3. LOGIC PAGINATION (Bisa jalan karena filteredProjects sudah ada) ---
    const totalPages = Math.ceil(filteredProjects.length / itemsPerPage);
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = filteredProjects.slice(indexOfFirstItem, indexOfLastItem);

    // --- 4. EFFECT & DATA LAIN ---
    useEffect(() => {
        setCurrentPage(1);
    }, [searchTerm, selectedYear]);

    const featuredProjects = [
        {
            year: "2026",
            title: "Revitalisasi Atap Terminal Lanjutan Bandara Depati Amir Pangkalpinang",
            company: "PT. Angkasa Pura II",
            location: "Bangka Belitung, Kab. Bangka Tengah"
        },
        {
            year: "2025",
            title: "Pengadaan AED (Automatedd External Defibrillator",
            company: "PT. Timah, Tbk",
            location: "Bangka Belitung, Kota Pangkalpinang"
        },
        {
            year: "2024",
            title: "Pengadaan Jasa Penggantian Asbes Rumah Sakit Bakti Timah Pangkalpinang",
            company: "PT. Bakti Timah Medika",
            location: "Bangka Belitung, Kota Pangkalpinang"
        },
    ]

    return (
        <main className="bg-[#1a1a1a] min-h-screen text-slate-900">
            <Navbar />

            {/* HERO SECTION - Background */}
            <section className="relative h-[70vh] w-full overflow-hidden">

                {/* Static Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#0a1128] via-[#0d1a3a] to-[#0a1128]" />
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(227,30,36,0.12)_0%,_transparent_55%)]" />
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_rgba(227,30,36,0.08)_0%,_transparent_55%)]" />

                {/* Teks Hero Center */}
                <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
                    <h1 className="text-white text-6xl md:text-8xl font-black italic tracking-tighter capitalize">
                        {t('heroTitle')}
                    </h1>
                </div>
            </section>

            {/* CONTENT SECTION - Efek Card Putih Melengkung */}
            <section className="relative z-20 -mt-20">
                <div className="bg-white rounded-t-[60px] pt-20 pb-32 px-6 md:px-12 min-h-screen">
                    <div className="max-w-7xl mx-auto"> {/* Lebarin container biar tabel leluasa */}

                        {/* Header Riwayat - Tetap Center */}
                        <div className="text-center mb-20">
                            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 capitalize inline-block relative">
                                {t('historyTitle')}
                                <div className="mt-2 h-1.5 bg-red-600 w-full"></div>
                            </h2>
                        </div>

                        {/* 1. FEATURED PROJECTS - 6 MINI TABLES */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20 text-left">
                            {featuredProjects.map((project, idx) => (
                                <div key={idx} className="bg-slate-50 rounded-3xl p-8 border border-slate-100 hover:border-red-600 hover:shadow-2xl transition-all duration-500 group relative overflow-hidden">
                                    {/* Badge Tahun */}
                                    <div className="flex justify-between items-center mb-6">
                                        <span className="bg-red-600 text-white text-[10px] font-black px-4 py-1.5 rounded-full capitalize tracking-widest">
                                            {t('projectLabel')} {project.year}
                                        </span>
                                        <span className="text-slate-200 font-black text-2xl italic group-hover:text-red-100 transition-colors">0{idx + 1}</span>
                                    </div>

                                    {/* Judul Project (Capitalize) */}
                                    <h3 className="text-lg font-black text-slate-900 leading-tight mb-6 min-h-[4rem] group-hover:text-red-600 transition-colors">
                                        {project.title}
                                    </h3>

                                    {/* Hover Decor */}
                                    <div className="absolute bottom-0 left-0 h-1 w-0 bg-red-600 group-hover:w-full transition-all duration-500"></div>
                                </div>
                            ))}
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