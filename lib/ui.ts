// Kelas UI bersama berbasis token (lihat app/globals.css @theme).
// Satu gaya tombol primer dan satu sekunder (plus varian sekunder di latar gelap).

export type ButtonVariant = 'primary' | 'secondary' | 'secondaryOnDark'

const BUTTON_BASE =
    'inline-flex min-h-11 items-center justify-center gap-2 rounded-control px-6 text-sm font-semibold transition-colors duration-200 ' +
    'focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-60'

const BUTTON_VARIANTS: Record<ButtonVariant, string> = {
    primary: 'bg-brand-600 text-white hover:bg-brand-700 focus-visible:outline-brand-600',
    secondary: 'border border-ink/20 bg-white text-ink hover:border-ink hover:bg-ink hover:text-white focus-visible:outline-brand-600',
    secondaryOnDark: 'border border-white/40 text-white hover:border-white hover:bg-white hover:text-navy-950 focus-visible:outline-white',
}

export const buttonClass = (variant: ButtonVariant = 'primary', extra = '') =>
    `${BUTTON_BASE} ${BUTTON_VARIANTS[variant]}${extra ? ` ${extra}` : ''}`

/** Label kecil di atas judul section. */
export const eyebrowClass = 'text-xs font-semibold uppercase tracking-[0.14em] text-brand-600'

/** Heading section (h2) standar. */
export const sectionTitleClass = 'font-display text-h2 font-bold text-ink'

/** Garis aksen pendek di bawah heading. */
export const accentBarClass = 'h-1 w-12 rounded-full bg-brand-600'
