'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import Footer from "@/components/footer"
import Navbar from "@/components/navbar"
import PartnersSection from "@/components/partners-section"
import ContactSection from "@/components/contact-section"
import { useTranslations } from 'next-intl';
import { accentBarClass, buttonClass, sectionTitleClass } from '@/lib/ui';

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
    <main className="min-h-screen bg-white">
      {/* Navbar */}
      <Navbar />

      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        {/* Static Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a0f1e] via-[#0d1b3e] to-[#0a1628]" />
        {/* Subtle overlay texture */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(30,80,160,0.25)_0%,_transparent_60%)]" />

        {/* Teks Utama */}
        <div className="relative z-10 text-center px-6">
          <h1 className="text-xl sm:text-4xl md:text-6xl lg:text-7xl font-bold capitalize tracking-tight leading-tight text-white">
            PT WIFACORP Tbk
          </h1>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="bg-white py-section md:py-section-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

            {/* Left: Image with Counter */}
            <div className="relative">
              <div className="relative w-full aspect-[4/3] rounded-card overflow-hidden bg-surface">
                <Image
                  src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&q=80"
                  alt="Wifacorp Team"
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>

              <div className="absolute -bottom-5 right-4 md:-bottom-6 md:-right-6 bg-brand-600 text-white px-6 py-4 md:px-8 rounded-card shadow-raised">
                <div className="flex items-center gap-3">
                  <span className="font-display text-4xl md:text-5xl font-bold leading-none">{experience}+</span>
                  <span className="max-w-[7rem] text-xs font-semibold uppercase leading-tight tracking-[0.12em] text-white/90">{tAbout('experience')}</span>
                </div>
              </div>
            </div>

            {/* Right: Text Content */}
            <div className="space-y-6 pt-6 lg:pt-0">
              <div className="space-y-4">
                <h2 className={sectionTitleClass}>
                  {tAbout('title')}
                </h2>
                <div className={accentBarClass} aria-hidden="true" />
              </div>

              <p className="max-w-prose text-lg leading-relaxed text-body">
                {tAbout('description')}
              </p>
              <p className="max-w-prose text-lg leading-relaxed text-body">
                {tAbout('description2')}
              </p>

              <Link href="/about" className={buttonClass('secondary', 'group mt-2')}>
                {tAbout('cta')}
                <span className="group-hover:translate-x-1 transition-transform duration-200">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* BUSINESS UNITS SECTION */}
      <section className="bg-navy-950 py-section md:py-section-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Judul Section */}
          <div className="text-center mb-12 md:mb-16 space-y-4">
            <h2 className="font-display text-h2 font-bold text-white">
              {tBusiness('title')}
            </h2>
            <div className={`${accentBarClass} mx-auto`} aria-hidden="true" />
            <p className="text-white/75 max-w-xl mx-auto text-lg leading-relaxed">
              {tBusiness('description')}
            </p>
          </div>

          {/* Grid Business Units */}
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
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
            ].map((item) => (
              <li
                key={item.link}
                className="group flex h-full flex-col items-center rounded-card border border-white/10 bg-navy-900 p-6 md:p-8 text-center transition-colors duration-300 hover:border-brand-500"
              >
                {/* Circle Image Wrapper */}
                <div className="relative w-32 h-32 rounded-full overflow-hidden border-2 border-white/15 transition-colors duration-300 group-hover:border-brand-500 mb-6">
                  <Image
                    src={item.img}
                    alt={item.title}
                    fill
                    sizes="128px"
                    className="object-cover"
                  />
                </div>

                <h3 className="font-display text-h4 font-semibold text-white mb-3">
                  {item.title}
                </h3>

                <p className="mb-6 text-white/70 text-sm leading-relaxed">
                  {item.desc}
                </p>

                <Link href={item.link} className={buttonClass('secondaryOnDark', 'mt-auto')}>
                  {tBusiness('cta')}
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M7 7h10v10" />
                  </svg>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* LEGACY WIFA / PORTFOLIO SECTION */}
      <section className="py-section md:py-section-lg bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Heading Portfolio */}
          <div className="mb-12 md:mb-16 space-y-4">
            <h2 className={sectionTitleClass}>
              WIFACORP <span className="text-brand-600">Gallery</span>
            </h2>
            <div className={accentBarClass} aria-hidden="true" />
          </div>

          {/* Portfolio Grid */}
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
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
            ].map((project) => (
              <li key={project.img} className="group">
                {/* Image Container with Aspect Ratio */}
                <div className="relative overflow-hidden rounded-card aspect-[4/5] bg-surface">
                  <Image
                    src={project.img}
                    alt={project.title}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                {/* Project Info */}
                <div className="mt-5">
                  <h3 className="font-display text-h4 font-semibold text-ink transition-colors group-hover:text-brand-600">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted">
                    {project.location}
                  </p>
                </div>
              </li>
            ))}
          </ul>

        </div>
      </section>

      <PartnersSection />

      <ContactSection />

      <Footer />
    </main >
  )
}