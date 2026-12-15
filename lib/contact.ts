// Klien form kontak: kirim ke route handler /api/contact.
// Kredensial EmailJS / Google Sheets hanya dibaca di server dari environment variable.

import type { ContactFieldErrors, ContactPayload } from './contact-validation'

export type { ContactPayload } from './contact-validation'

export type ContactErrorCode = 'validation' | 'rateLimited' | 'unavailable' | 'sendFailed' | 'network'

export type ContactResult =
  | { ok: true }
  | { ok: false; error: ContactErrorCode; fields?: ContactFieldErrors }

export async function sendContact(payload: ContactPayload & { website?: string }): Promise<ContactResult> {
  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
    if (res.ok) return { ok: true }

    const body = (await res.json().catch(() => ({}))) as { error?: ContactErrorCode; fields?: ContactFieldErrors }
    return { ok: false, error: body.error ?? 'sendFailed', fields: body.fields }
  } catch {
    return { ok: false, error: 'network' }
  }
}
