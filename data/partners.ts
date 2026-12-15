// Sumber data mitra terpusat. Dipakai oleh /partners, PartnersSection, dan panel navbar.

export type Partner = {
  id: number
  /** Nama mitra asli. Kosong bila entri masih placeholder. */
  name?: string
  logo: string
  /** Logo ada, tetapi nama mitra belum dikonfirmasi klien (OQ-10). */
  placeholder?: true
  /** Tampil di section Mitra (home, about, business, work). */
  featured?: true
}

export type PartnerCategoryKey = 'materialSuppliers' | 'healthcare' | 'trading' | 'agribusiness'

export type PartnerCategory = {
  key: PartnerCategoryKey
  /** id anchor di halaman /partners */
  anchor: string
  partners: Partner[]
}

const logo = (id: number) => `/partner-${id}.png`
const partner = (id: number, name: string, opts: { featured?: true } = {}): Partner => ({ id, name, logo: logo(id), ...opts })
/** Logo tanpa nama yang terkonfirmasi. Nama tidak dikarang; tunggu daftar dari klien (OQ-10). */
const placeholder = (id: number): Partner => ({ id, logo: logo(id), placeholder: true })

const range = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, i) => from + i)

const materialSuppliers: Partner[] = range(1, 15).map(placeholder)

const healthcare: Partner[] = [
  partner(17, 'Promed', { featured: true }),
  partner(18, 'PT. Otto Pharmaceutical Industries', { featured: true }),
  partner(19, 'PT. Surya Dermato Medica Laboratories', { featured: true }),
  partner(20, 'PT. Pratapa Normala', { featured: true }),
  partner(21, 'Sanbe Farma', { featured: true }),
  partner(22, 'PT. Simex Pharmaceutical Indonesia', { featured: true }),
  partner(23, 'PT. Interbat', { featured: true }),
]

const trading: Partner[] = range(24, 49).map(placeholder)

const agribusiness: Partner[] = [
  partner(50, 'PT. Pupuk Indonesia (Persero)', { featured: true }),
  partner(51, 'PT. Saprotan Utama', { featured: true }),
]

export const partnerCategories: PartnerCategory[] = [
  { key: 'materialSuppliers', anchor: 'material-suppliers', partners: materialSuppliers },
  { key: 'healthcare', anchor: 'healthcare', partners: healthcare },
  { key: 'trading', anchor: 'general-trading', partners: trading },
  { key: 'agribusiness', anchor: 'agribusiness', partners: agribusiness },
]

const allPartners = partnerCategories.flatMap((c) => c.partners)

/** Logo yang tampil di section Mitra: hanya entri dengan flag `featured`. */
export const featuredPartners: Partner[] = allPartners.filter((p) => p.featured)

/** Entri placeholder (untuk laporan dan pengecekan). */
export const placeholderPartners: Partner[] = allPartners.filter((p) => p.placeholder)
