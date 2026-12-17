import type { Metadata } from 'next'
import './globals.css'
import { archivo, sourceSans } from './fonts'
import Providers from '@/components/providers'
import OrganizationJsonLd from '@/components/json-ld'
import { buildMetadata, DEFAULT_LOCALE, SITE_NAME } from '@/lib/seo'
import { getSiteUrl } from '@/lib/site'

const site = getSiteUrl()
const home = buildMetadata('home')

export const metadata: Metadata = {
    ...home,
    ...(site && { metadataBase: site }),
    title: { default: SITE_NAME, template: `%s | ${SITE_NAME}` },
    applicationName: SITE_NAME,
    robots: { index: true, follow: true },
    icons: {
        icon: [{ url: '/logo-wifacorp.svg', type: 'image/svg+xml' }],
        apple: [{ url: '/logo-wifacorp-180.png', sizes: '180x180', type: 'image/png' }],
    },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang={DEFAULT_LOCALE} data-scroll-behavior="smooth" className={`${archivo.variable} ${sourceSans.variable}`}>
            <body className="font-sans antialiased">
                <OrganizationJsonLd />
                <Providers>{children}</Providers>
            </body>
        </html>
    )
}
