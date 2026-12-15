// Konfigurasi tunggal akun media sosial WIFACORP.
// Isi `url` hanya dengan alamat akun resmi yang dikonfirmasi klien (OQ-11).
// Platform dengan url null tidak ditampilkan; bila semuanya null, kolom "Ikuti Kami" disembunyikan.

export type SocialPlatform = 'instagram' | 'youtube' | 'x'

export type SocialLink = {
  platform: SocialPlatform
  /** Nama platform untuk aria-label. */
  name: string
  url: string | null
}

export const socialLinks: SocialLink[] = [
  { platform: 'instagram', name: 'Instagram', url: null },
  { platform: 'youtube', name: 'YouTube', url: null },
  { platform: 'x', name: 'X', url: null },
]

/** Hanya akun yang punya URL nyata. */
export const activeSocialLinks = socialLinks.filter(
  (s): s is SocialLink & { url: string } => typeof s.url === 'string' && s.url.length > 0,
)
