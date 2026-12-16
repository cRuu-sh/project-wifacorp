/**
 * Badge logo WIFACORP (bentuk dan path W sama dengan public/logo-wifacorp.svg), inline supaya warnanya
 * bisa mengikuti latar: default = kotak navy + W putih (latar terang), inverse = kotak putih + W navy (latar gelap).
 * Dekoratif: teks "WIFACORP" selalu ada di sebelahnya.
 */
export default function LogoMark({ inverse = false, className = '' }: { inverse?: boolean; className?: string }) {
    return (
        <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false" className={`shrink-0 ${className}`}>
            <rect width="32" height="32" rx="6.85" className={`transition-colors ${inverse ? 'fill-white' : 'fill-navy-950'}`} />
            <path
                d="M6.5 9.5 L11.25 22.5 L16 12.5 L20.75 22.5 L25.5 9.5"
                fill="none"
                strokeWidth={3.4}
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`transition-colors ${inverse ? 'stroke-navy-950' : 'stroke-white'}`}
            />
        </svg>
    )
}
