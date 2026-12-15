// Satu sumber kebenaran untuk tahun berdiri dan lama pengalaman.
// Sumber: akta pendirian CV. Andika No. 10, 29-12-1992 (tab Lisensi) dan Our Story ("berdiri sejak 1992").
export const FOUNDED_YEAR = 1992

/** Lama pengalaman dalam tahun, dihitung dari tahun berjalan. */
export const yearsOfExperience = (now: Date = new Date()) => now.getFullYear() - FOUNDED_YEAR
