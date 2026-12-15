'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import Footer from "@/components/footer"
import Navbar from "@/components/navbar"
import PartnersSection from "@/components/partners-section"
import ContactSection from "@/components/contact-section"
import { useTranslations } from 'next-intl';

export default function Home() {
  const [experience, setExperience] = useState(0)
  const targetYear = 34
  const tAbout = useTranslations('About');
  const tBusiness = useTranslations('Business');

  // Efek counter buat angka tahun
  useEffect(() => {
    let start = 0
    const duration = 2000
    const increment = targetYear / (duration / 16)
    const timer = setInterval(() => {
      start += increment
      if (start >= targetYear) {
        setExperience(targetYear)
        clearInterval(timer)
      } else {
        setExperience(Math.floor(start))
      }
    }, 16)
    return () => clearInterval(timer)
  }, [])

  return (
    <main className="min-h-screen bg-black">
      {/* Navbar */}
      <Navbar />

      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        {/* Static Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0f1e] via-[#0d1b3e] to-[#0a1628]" />
        {/* Subtle overlay texture */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(30,80,160,0.25)_0%,_transparent_60%)]" />

        {/* Teks Utama */}
        <div className="relative z-10 text-center px-6">
          <h1 className="text-xl sm:text-4xl md:text-6xl lg:text-7xl font-black capitalize tracking-tighter leading-tight text-white drop-shadow-2xl">
            PT WIFACORP Tbk
          </h1>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="relative bg-white py-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/about_bg.png"
            alt="About background"
            fill
            className="object-cover opacity-10"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

            {/* Left: Image with Counter */}
            <div className="relative group">
              <div className="relative w-full h-[450px] rounded-2xl overflow-hidden shadow-2xl border border-gray-100">
                <Image
                  src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&q=80"
                  alt="Wifacorp Team"
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>

              <div className="absolute -bottom-4 -righ  t-2 md:-bottom-6 md:-right-6 bg-red-600 text-white px-8 py-4 rounded-2xl shadow-xl">
                <div className="flex items-center gap-2">
                  <span className="text-3xl md:text-5xl font-black italic">{experience}</span>
                  <div className="flex flex-col leading-none">
                    <span className="text-xl font-bold">+</span>
                    <span className="text-[10px] capitalize font-black tracking-widest text-white/90">{tAbout('experience')}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Text Content */}
            <div className="space-y-8">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-gray-900 tracking-tighter capitalize italic border-l-8 border-red-600 pl-6 leading-none">
                {tAbout('title')}
              </h2>

              <p className="text-gray-600 text-lg leading-relaxed font-medium">
                {tAbout('description')}
              </p>
              <p className="text-gray-600 text-lg leading-relaxed font-medium">
                {tAbout('description2')}
              </p>

              <Link
                href="/about"
                className="group inline-flex items-center gap-4 bg-gray-900 text-white font-bold px-8 py-4 rounded-xl hover:bg-red-600 transition-all uppercase tracking-widest text-xs"
              >
                {tAbout('cta')}
                <span className="group-hover:translate-x-2 transition-transform duration-300">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* BUSINESS UNITS SECTION */}
      <section className="relative py-24 overflow-hidden">
        {/* Static Background */}
        <div className="absolute inset-0 z-0 bg-gradient-to-br from-[#0a1128] via-[#0d1a3a] to-[#0a1128]">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(227,30,36,0.12)_0%,_transparent_55%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_rgba(227,30,36,0.08)_0%,_transparent_55%)]" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          {/* Judul Section */}
          <div className="text-center text-white mb-20 space-y-4">
            <h2 className="text-4xl md:text-5xl font-black capitalize italic tracking-tighter">
              {tBusiness('title')}
            </h2>
            <div className="w-20 h-1.5 bg-red-600 mx-auto"></div>
            <p className="text-gray-300 max-w-lg mx-auto font-medium">
              {tBusiness('description')}
            </p>
          </div>

          {/* Grid Business Units */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {[
              {
                title: tBusiness('units.construction.title'),
                desc: tBusiness('units.construction.desc'),
                img: "/konstruksi.png",
                link: "/business?type=konstruksi"
              },
              {
                title: tBusiness('units.agribusiness.title'),
                desc: tBusiness('units.agribusiness.desc'),
                img: "/agrobisnis.jpg",
                link: "/business?type=agrobisnis"
              },
              {
                title: tBusiness('units.trading.title'),
                desc: tBusiness('units.trading.desc'),
                img: "/investmen.png",
                link: "/business?type=perdagangan"
              },
              {
                title: tBusiness('units.healthcare.title'),
                desc: tBusiness('units.healthcare.desc'),
                img: "/rumah_sakit.png",
                link: "/business?type=kesehatan"
              }
            ].map((item, index) => (
              <div
                key={index}
                className="group relative bg-white/5 backdrop-blur-md rounded-[2.5rem] p-8 border border-white/10 hover:border-red-600/60 hover:shadow-[0_0_30px_rgba(227,30,36,0.15)] transition-all duration-500 hover:-translate-y-3 overflow-hidden flex flex-col items-center text-center"
              >
                {/* Circle Image Wrapper */}
                <div className="relative w-40 h-40 rounded-full overflow-hidden border-4 border-white/10 group-hover:border-red-600 transition-colors duration-500 mb-8">
                  <Image
                    src={item.img}
                    alt={item.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>

                {/* Konten selalu tampil */}
                <div className="flex flex-col items-center w-full px-4 pb-4">
                  <div className="min-h-[3.5rem] flex items-center justify-center mb-3">
                    <h3 className="text-xl font-black text-white capitalize italic tracking-tighter leading-tight">
                      {item.title}
                    </h3>
                  </div>

                  <p className="text-gray-400 text-sm leading-relaxed text-center">
                    {item.desc}
                  </p>

                  <div className="mt-6">
                    <Link href={item.link}>
                      <button className="flex items-center justify-center gap-2 bg-transparent border border-white/40 text-white text-[10px] font-bold px-6 py-2.5 rounded-full hover:bg-red-600 hover:border-red-600 transition-all duration-300 uppercase tracking-widest whitespace-nowrap">
                        {tBusiness('cta')}
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M7 7h10v10" />
                        </svg>
                      </button>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LEGACY WIFA / PORTFOLIO SECTION */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6">

          {/* Heading Portfolio */}
          <div className="mb-20 border-l-8 border-red-600 pl-6">
            <h2 className="text-3xl md:text-5xl font-black text-gray-900 tracking-tighter capitalize italic leading-none">
              WIFACORP <span className="text-red-600">Gallery</span>
            </h2>
          </div>

          {/* Portfolio Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                title: "Danau Taman Perumahan PT. Timah Tbk.",
                location: "Danau Taman Perumahan PT. Timah Tbk.",
                img: "/portofolio-1.png"
              },
              {
                title: "Revitalisasi Atap Bandar Udara Depati Amir Pangkalpinang",
                location: "Revitalisasi Atap Bandar Udara Depati Amir Pangkalpinang",
                img: "/portofolio-2.png"
              },
              {
                title: "Reparasi Pagar Wiremesh Bandara ",
                location: "Reparasi Pagar Wiremesh Bandara",
                img: "https://images.unsplash.com/photo-1769752803898-e7e9a843a120?q=80&w=800&auto=format&fit=crop"
              }
            ].map((project, index) => (
              <div key={index} className="group cursor-pointer">
                {/* Image Container with Aspect Ratio */}
                <div className="relative overflow-hidden rounded-2xl aspect-[3/4] bg-gray-100 shadow-2xl">
                  <Image
                    src={project.img}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-1000 group-hover:scale-110"
                  />
                  {/* Subtle Overlay on Hover */}
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>

                {/* Project Info */}
                <div className="mt-8 text-center px-4">
                  <h3 className="font-black text-gray-900 text-lg md:text-xl leading-tight group-hover:text-red-600 transition-colors capitalize italic tracking-tighter">
                    {project.title}
                  </h3>
                  <div className="w-10 h-1 bg-gray-200 mx-auto my-4 group-hover:w-20 group-hover:bg-red-600 transition-all duration-500"></div>
                  <p className="text-[10px] md:text-[11px] text-gray-400 capitalize tracking-[0.2em] font-bold">
                    {project.location}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      <PartnersSection />

      <ContactSection />

      <Footer />
    </main >
  )
}