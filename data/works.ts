// Daftar pekerjaan garis besar untuk halaman /work (revisi klien #6).
//
// Sumber: 72 entri riwayat proyek lama (data/projectsData.ts, dihapus di commit ini;
// isi lengkapnya tetap ada di riwayat git). Setiap judul kontrak diringkas menjadi
// nama pekerjaan umum. `packages` = jumlah entri sumber, `years` = tahun terawal dan
// terakhir di sumber, `location` = gabungan lokasi di sumber. Lokasi "Indonesia"
// (tidak spesifik) dianggap kosong, sehingga tidak ditampilkan.
// Nama tampilan ada di messages/*.json → Work.items.<key>.
//
// TODO(B6): semua entri di bawah adalah ringkasan, jadi nama, pengelompokan, dan lokasinya perlu dikonfirmasi klien.

export type WorkCategoryKey = 'construction' | 'materials' | 'healthcare' | 'marine'

export type WorkItem = {
  key: string
  /** jumlah paket pekerjaan di sumber */
  packages: number
  /** [tahun awal, tahun akhir] dari sumber */
  years: [number, number]
  /** lokasi dari sumber; undefined bila sumber tidak spesifik */
  location?: string
}

export type WorkCategory = {
  key: WorkCategoryKey
  items: WorkItem[]
}

export const workCategories: WorkCategory[] = [
  {
    key: 'construction',
    items: [
      // TODO(B6): 6 entri renovasi/pembongkaran rumah dinas & asrama karyawan.
      { key: 'housing', packages: 6, years: [2015, 2023], location: 'Bangka, Bangka Barat, Belinyu & Mentok' },
      // TODO(B6): fasilitas pendukung Tanur 3, gedung arsip corebox, bangunan monitor timbangan.
      { key: 'facilities', packages: 3, years: [2015, 2020], location: 'Kepulauan Riau, Merawang & Toboali' },
      // TODO(B6): stasiun pengumpul dan kantor di Jakarta.
      { key: 'officeRepair', packages: 2, years: [2020, 2024], location: 'Bangka Barat & Jakarta' },
      // TODO(B6): 5 entri pembangunan/pemeliharaan steiger kayu.
      { key: 'jetty', packages: 5, years: [2020, 2022], location: 'Bangka Selatan & Bangka Barat' },
      // TODO(B6): lokasi di sumber hanya "Indonesia", jadi disembunyikan. Konfirmasi nama bandara.
      { key: 'airport', packages: 3, years: [2024, 2026] },
      // TODO(B6): jogging track, dinding penahan beton, pagar 270 m.
      { key: 'civil', packages: 3, years: [2015, 2023], location: 'Bangka Belitung & Bangka Barat' },
    ],
  },
  {
    key: 'materials',
    items: [
      // TODO(B6): 15 entri pelat/sheet/grating untuk stok gudang.
      { key: 'plates', packages: 15, years: [2023, 2025], location: 'Sungailiat, Mentok & Kundur' },
      // TODO(B6): 10 entri angle/channel/beam/besi profil.
      { key: 'profiles', packages: 10, years: [2023, 2026], location: 'Sungailiat, Mentok & Kundur' },
      // TODO(B6): 7 entri pipa, elbow, flange, spare part.
      { key: 'pipes', packages: 7, years: [2025, 2026], location: 'Sungailiat, Mentok & Kundur' },
      // TODO(B6): bolt & nut, material workshop, stok gudang. Lokasi hanya 1 dari 3 entri, jadi disembunyikan.
      { key: 'otherMaterials', packages: 3, years: [2022, 2024] },
    ],
  },
  {
    key: 'healthcare',
    items: [
      // TODO(B6): gedung RS dan gedung rawat inap.
      { key: 'healthBuilding', packages: 2, years: [2016, 2017], location: 'Sungailiat' },
      // TODO(B6): penggantian asbes dan renovasi ruang rawat.
      { key: 'healthRenovation', packages: 2, years: [2024, 2024], location: 'Pangkalpinang & Sungailiat' },
      // TODO(B6): lokasi di sumber hanya "Indonesia", jadi disembunyikan.
      { key: 'healthEquipment', packages: 1, years: [2025, 2025] },
    ],
  },
  {
    key: 'marine',
    items: [
      // TODO(B6): 8 entri sewa kapal pompong.
      { key: 'marinePompong', packages: 8, years: [2015, 2024], location: 'Bangka' },
      // TODO(B6): sewa speed boat (termasuk repeat order).
      { key: 'marineSpeed', packages: 2, years: [2025, 2026], location: 'Bangka' },
    ],
  },
]

/** Jumlah maksimal pekerjaan di Work Overview (grid 3 kolom x 4 baris). */
export const MAX_RECENT_WORKS = 12

/**
 * Urutan terbaru ke terlama: tahun akhir menurun, tahun awal menurun,
 * jumlah paket menurun, lalu key (stabil, tidak bergantung bahasa).
 */
export const compareRecent = (a: WorkItem, b: WorkItem) =>
  b.years[1] - a.years[1] ||
  b.years[0] - a.years[0] ||
  b.packages - a.packages ||
  a.key.localeCompare(b.key)

/** Semua pekerjaan tanpa pengelompokan, urut terbaru ke terlama. */
export const worksByRecency: WorkItem[] = workCategories.flatMap((c) => c.items).sort(compareRecent)

/** Pekerjaan yang tampil di Work Overview. */
export const recentWorks: WorkItem[] = worksByRecency.slice(0, MAX_RECENT_WORKS)
