// Validasi form kontak. Dipakai di klien (components/contact-section.tsx) dan server (app/api/contact/route.ts).

export const CONTACT_LIMITS = {
  name: { min: 2, max: 100 },
  email: { max: 254 },
  message: { min: 10, max: 2000 },
} as const

export type ContactField = 'name' | 'email' | 'message'
export type ContactFieldError = 'required' | 'tooShort' | 'tooLong' | 'invalidEmail'
export type ContactFieldErrors = Partial<Record<ContactField, ContactFieldError>>

export type ContactPayload = {
  name: string
  email: string
  message: string
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const str = (v: unknown) => (typeof v === 'string' ? v.trim() : '')

export function validateContact(input: Partial<Record<ContactField, unknown>>): {
  data: ContactPayload
  errors: ContactFieldErrors
} {
  const data: ContactPayload = {
    name: str(input.name),
    email: str(input.email),
    message: str(input.message),
  }
  const errors: ContactFieldErrors = {}

  if (!data.name) errors.name = 'required'
  else if (data.name.length < CONTACT_LIMITS.name.min) errors.name = 'tooShort'
  else if (data.name.length > CONTACT_LIMITS.name.max) errors.name = 'tooLong'

  if (!data.email) errors.email = 'required'
  else if (data.email.length > CONTACT_LIMITS.email.max) errors.email = 'tooLong'
  else if (!EMAIL_RE.test(data.email)) errors.email = 'invalidEmail'

  if (!data.message) errors.message = 'required'
  else if (data.message.length < CONTACT_LIMITS.message.min) errors.message = 'tooShort'
  else if (data.message.length > CONTACT_LIMITS.message.max) errors.message = 'tooLong'

  return { data, errors }
}

/** Ubah nomor tampilan ("+62 21 797 5311") menjadi href tel:. */
export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, '')}`
