import type { NextConfig } from "next";

/**
 * Header keamanan (B8/S2). CSP statis tanpa nonce, supaya semua halaman tetap prerender statis.
 *
 * Inventaris sumber daya browser (dari kode dan hasil build): semua dari origin sendiri.
 * - Skrip: chunk /_next/static + skrip inline Next (payload RSC, bootstrap) -> 'unsafe-inline'.
 *   JSON-LD (type="application/ld+json") adalah blok data, tidak dieksekusi.
 * - Style: CSS /_next/static + atribut style inline (next/image, framer-motion) -> 'unsafe-inline'.
 * - Gambar: /_next/image dan /public; data: untuk placeholder next/image; blob: cadangan.
 * - Media: tidak ada video/audio/iframe di situs (hero navy solid sejak R4) -> media-src 'none'.
 * - Font: next/font self-host (/_next/static/media).
 * - fetch: hanya /api/contact. EmailJS dan Google Apps Script dipanggil dari server, bukan browser.
 * - Tidak ada iframe, worker, form action eksternal, atau skrip/CDN pihak ketiga.
 *
 * Header ini dibaca saat build (`next build`), jadi CSP_MODE dan NEXT_PUBLIC_SITE_URL
 * harus tersedia sebagai variabel build.
 */
const isDev = process.env.NODE_ENV === "development";
const reportOnly = process.env.CSP_MODE === "report-only";
// upgrade-insecure-requests hanya bila situs memang disajikan lewat HTTPS,
// supaya `npm run start` di http://localhost tidak ikut di-upgrade.
const siteIsHttps = (process.env.NEXT_PUBLIC_SITE_URL ?? "").startsWith("https://");

const csp = [
  "default-src 'self'",
  // 'unsafe-eval' hanya untuk `next dev` (React dev tooling); tidak ada di produksi.
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "media-src 'none'",
  "font-src 'self'",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(siteIsHttps ? ["upgrade-insecure-requests"] : []),
].join("; ");

const securityHeaders = [
  {
    key: reportOnly ? "Content-Security-Policy-Report-Only" : "Content-Security-Policy",
    value: csp,
  },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: [
      "accelerometer=()",
      "autoplay=()",
      "bluetooth=()",
      "camera=()",
      "display-capture=()",
      "encrypted-media=()",
      "fullscreen=()",
      "geolocation=()",
      "gyroscope=()",
      "hid=()",
      "magnetometer=()",
      "microphone=()",
      "midi=()",
      "payment=()",
      "publickey-credentials-get=()",
      "screen-wake-lock=()",
      "serial=()",
      "usb=()",
      "xr-spatial-tracking=()",
      "browsing-topics=()",
    ].join(", "),
  },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  // HSTS sengaja tidak dipasang di aplikasi: diurus Traefik/Coolify (OQ-68).
];

const nextConfig: NextConfig = {
  output: "standalone",
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
