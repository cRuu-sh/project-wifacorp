import { Archivo, Source_Sans_3 } from 'next/font/google'

// Heading: Archivo (grotesk industrial, variable). Body: Source Sans 3 (humanis, nyaman dibaca).
// next/font mengunduh saat build dan menyajikan dari domain sendiri (self-hosted).
export const archivo = Archivo({
    subsets: ['latin', 'latin-ext'],
    variable: '--font-archivo',
    display: 'swap',
})

export const sourceSans = Source_Sans_3({
    subsets: ['latin', 'latin-ext'],
    variable: '--font-source-sans',
    display: 'swap',
})
