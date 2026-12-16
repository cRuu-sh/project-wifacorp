import Image from 'next/image'
import { useTranslations } from 'next-intl'
import type { Partner } from '@/data/partners'

// Lebar kartu per jumlah kolom (flex-wrap + gap). Baris terakhir yang tidak penuh di-center.
// gap-4 (1rem) untuk base/sm, lg:gap-6 (1.5rem) untuk lg.
const BASE_W: Record<number, string> = {
    2: 'w-[calc(50%-0.5rem)]',
    3: 'w-[calc(33.333%-0.667rem)]',
    4: 'w-[calc(25%-0.75rem)]',
}
const SM_W: Record<number, string> = {
    3: 'sm:w-[calc(33.333%-0.667rem)]',
    4: 'sm:w-[calc(25%-0.75rem)]',
}
const LG_W: Record<number, string> = {
    4: 'lg:w-[calc(25%-1.125rem)]',
    5: 'lg:w-[calc(20%-1.2rem)]',
    6: 'lg:w-[calc(16.666%-1.25rem)]',
    7: 'lg:w-[calc(14.285%-1.286rem)]',
}

/**
 * Pilih jumlah kolom per breakpoint agar baris terakhir tidak menyisakan satu item yatim:
 * 1) habis dibagi (minimal 3 kolom), 2) sisa >= setengah baris, 3) sisa bukan 1, 4) kandidat pertama.
 * Baris terakhir yang tidak penuh di-center oleh flex-wrap.
 */
function pickColumns(count: number, candidates: number[]): number {
    const rem = (n: number) => count % n
    return (
        candidates.find((n) => n >= 3 && rem(n) === 0) ??
        candidates.find((n) => rem(n) !== 1 && rem(n) / n >= 0.5) ??
        candidates.find((n) => rem(n) !== 1) ??
        candidates[0]
    )
}

export function partnerGridColumns(count: number) {
    const base = pickColumns(count, [3, 2, 4])
    const sm = pickColumns(count, [4, 3])
    const lg = pickColumns(count, [7, 6, 5, 4].filter((n) => n <= Math.max(count, 4)))
    return { base, sm, lg }
}

export default function PartnerGrid({ partners }: { partners: Partner[] }) {
    const t = useTranslations('Partners')
    const { base, sm, lg } = partnerGridColumns(partners.length)
    const itemWidth = `${BASE_W[base]} ${SM_W[sm]} ${LG_W[lg]}`

    return (
        <ul className="flex flex-wrap justify-center gap-4 lg:gap-6">
            {partners.map((p) => (
                <li key={p.id} className={`${itemWidth} shrink-0`}>
                    <div className="group flex aspect-[3/2] items-center justify-center rounded-card border border-line bg-white p-4 transition-shadow duration-300 hover:shadow-card md:p-5">
                        <div className="logo-hover-zoom relative h-full w-full">
                            <Image
                                src={p.logo}
                                alt={p.name ?? t('logoAlt')}
                                fill
                                sizes="(min-width: 1024px) 180px, (min-width: 640px) 25vw, 33vw"
                                className="object-contain grayscale transition duration-300 group-hover:grayscale-0"
                            />
                        </div>
                    </div>
                </li>
            ))}
        </ul>
    )
}
