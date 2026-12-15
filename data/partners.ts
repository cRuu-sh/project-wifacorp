// Sumber data mitra terpusat. Dipakai oleh /partners, PartnersSection, dan panel navbar.

export type Partner = {
  id: number
  name: string
  logo: string
}

export type PartnerCategoryKey = 'materialSuppliers' | 'healthcare' | 'trading' | 'agribusiness'

export type PartnerCategory = {
  key: PartnerCategoryKey
  /** id anchor di halaman /partners */
  anchor: string
  partners: Partner[]
}

const logo = (id: number) => `/partner-${id}.png`
const partner = (id: number, name: string): Partner => ({ id, name, logo: logo(id) })

// TODO(B6): ganti nama dummy "Partner N" dengan nama mitra asli dari klien (OQ-10).
const materialSuppliers: Partner[] = Array.from({ length: 15 }, (_, i) => partner(i + 1, `Partner ${i + 1}`))

const healthcare: Partner[] = [
  partner(17, 'Promed'),
  partner(18, 'PT. Otto Pharmaceutical Industries'),
  partner(19, 'PT. Surya Dermato Medica Laboratories'),
  partner(20, 'PT. Pratapa Normala'),
  partner(21, 'Sanbe Farma'),
  partner(22, 'PT. Simex Pharmaceutical Indonesia'),
  partner(23, 'PT. Interbat'),
]

// TODO(B6): ganti nama dummy "Trading Partner N" dengan nama mitra asli dari klien (OQ-10).
const trading: Partner[] = Array.from({ length: 26 }, (_, i) => partner(i + 24, `Trading Partner ${i + 24}`))

const agribusiness: Partner[] = [
  partner(50, 'PT. Pupuk Indonesia (Persero)'),
  partner(51, 'PT. Saprotan Utama'),
]

export const partnerCategories: PartnerCategory[] = [
  { key: 'materialSuppliers', anchor: 'material-suppliers', partners: materialSuppliers },
  { key: 'healthcare', anchor: 'healthcare', partners: healthcare },
  { key: 'trading', anchor: 'general-trading', partners: trading },
  { key: 'agribusiness', anchor: 'agribusiness', partners: agribusiness },
]

/** Logo yang tampil di section Mitra (home, about, business, work). */
export const featuredPartners: Partner[] = materialSuppliers.slice(0, 6)
