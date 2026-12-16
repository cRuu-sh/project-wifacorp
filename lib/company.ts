// Satu sumber kebenaran untuk tahun berdiri dan lama pengalaman.
// Sumber: akta pendirian CV. Andika No. 10, 29-12-1992 (tab Lisensi) dan Our Story ("berdiri sejak 1992").
export const FOUNDED_YEAR = 1992

/** Lama pengalaman dalam tahun, dihitung dari tahun berjalan. */
export const yearsOfExperience = (now: Date = new Date()) => now.getFullYear() - FOUNDED_YEAR

/**
 * Alamat terstruktur untuk JSON-LD (PostalAddress), diturunkan dari alamat tampilan di messages Contact.address.
 * Tanpa kode pos (belum dikonfirmasi klien).
 */
export const POSTAL_ADDRESS = {
  streetAddress: 'Jl. Fatmawati, No. 60A',
  addressLocality: 'Pangkalpinang',
  addressRegion: 'Kepulauan Bangka Belitung',
  addressCountry: 'ID',
} as const
