import idMessages from '@/messages/id.json'
import { FOUNDED_YEAR, POSTAL_ADDRESS } from '@/lib/company'
import { SITE_NAME } from '@/lib/seo'
import { absoluteUrl } from '@/lib/site'

/** JSON-LD Organization. Email dari messages Contact, alamat terstruktur dari lib/company. */
export default function OrganizationJsonLd() {
    const url = absoluteUrl('/')
    const logo = absoluteUrl('/logo-wifacorp.svg')
    const data = {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: SITE_NAME,
        ...(url && { url }),
        ...(logo && { logo }),
        foundingDate: String(FOUNDED_YEAR),
        email: idMessages.Contact.email,
        address: {
            '@type': 'PostalAddress',
            ...POSTAL_ADDRESS,
        },
    }

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
        />
    )
}
