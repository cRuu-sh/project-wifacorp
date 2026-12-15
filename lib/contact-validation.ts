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

// Email: local part ASCII (atext + titik), domain berlabel alfanumerik/tanda hubung, TLD huruf atau punycode.
const EMAIL_RE =
  /^[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+(?:[A-Za-z]{2,63}|xn--[A-Za-z0-9-]{1,59})$/
const EMAIL_LOCAL_MAX = 64

// Karakter kontrol (termasuk CR/LF/TAB) dan pemisah baris Unicode.
// eslint-disable-next-line no-control-regex
const CONTROL_ALL = /[\u0000-\u001F\u007F-\u009F\u2028\u2029]/g
// Untuk pesan: pertahankan baris baru (\n) dan tab, buang kontrol lainnya.
// eslint-disable-next-line no-control-regex
const CONTROL_EXCEPT_NL_TAB = /[\u0000-\u0008\u000B-\u001F\u007F-\u009F]/g

const str = (v: unknown) => (typeof v === 'string' ? v : '')

/** Satu baris: kontrol jadi spasi, spasi beruntun dirapatkan. Aman untuk header/subjek email. */
const singleLine = (v: string) => v.replace(CONTROL_ALL, ' ').replace(/\s+/g, ' ').trim()

/** Pesan multi-baris sebagai teks biasa: CRLF/CR jadi LF, kontrol lain dibuang. */
const multiLine = (v: string) =>
  v.replace(/\r\n?/g, '\n').replace(/[\u2028\u2029]/g, '\n').replace(CONTROL_EXCEPT_NL_TAB, '').trim()

const isValidEmail = (email: string) =>
  EMAIL_RE.test(email) && email.indexOf('@') <= EMAIL_LOCAL_MAX

export function validateContact(input: Partial<Record<ContactField, unknown>>): {
  data: ContactPayload
  errors: ContactFieldErrors
} {
  const data: ContactPayload = {
    name: singleLine(str(input.name)),
    // Email tidak boleh mengandung spasi/kontrol sama sekali; sisa yang tidak valid ditolak regex.
    email: str(input.email).replace(CONTROL_ALL, '').trim(),
    message: multiLine(str(input.message)),
  }
  const errors: ContactFieldErrors = {}

  if (!data.name) errors.name = 'required'
  else if (data.name.length < CONTACT_LIMITS.name.min) errors.name = 'tooShort'
  else if (data.name.length > CONTACT_LIMITS.name.max) errors.name = 'tooLong'

  if (!data.email) errors.email = 'required'
  else if (data.email.length > CONTACT_LIMITS.email.max) errors.email = 'tooLong'
  else if (!isValidEmail(data.email)) errors.email = 'invalidEmail'

  if (!data.message) errors.message = 'required'
  else if (data.message.length < CONTACT_LIMITS.message.min) errors.message = 'tooShort'
  else if (data.message.length > CONTACT_LIMITS.message.max) errors.message = 'tooLong'

  return { data, errors }
}

/** Ubah nomor tampilan ("+62 21 797 5311") menjadi href tel:. */
export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, '')}`
