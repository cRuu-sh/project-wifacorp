import idMessages from '@/messages/id.json'
import { FOUNDED_YEAR } from '@/lib/company'
import { SITE_NAME } from '@/lib/seo'
import { absoluteUrl } from '@/lib/site'

/** JSON-LD Organization. Telepon, email, dan alamat diambil dari sumber kontak yang ada (messages Contact). */
export default function OrganizationJsonLd() {
    const url = absoluteUrl('/')
    const logo = absoluteUrl('/logo_wifa.png')
    const data = {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: SITE_NAME,
        ...(url && { url }),
        ...(logo && { logo }),
        foundingDate: String(FOUNDED_YEAR),
        telephone: idMessages.Contact.phone,
        email: idMessages.Contact.email,
        address: {
            '@type': 'PostalAddress',
            streetAddress: idMessages.Contact.address,
            addressCountry: 'ID',
        },
    }

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
        />
    )
}
