# WIFACORP Company Profile

Situs company profile WIFACORP berbasis Next.js (App Router). Proyek ini terpisah dari WIFACORP Inventory App: tidak berbagi kode, database, maupun deployment.

Halaman: Beranda (`/`), Tentang (`/about`), Bisnis (`/business`), Mitra (`/partners`), dan Pekerjaan (`/work`). Semua halaman dirender statis; satu-satunya route dinamis adalah `/api/contact` untuk form kontak.

## Teknologi

| Komponen | Versi |
| --- | --- |
| Node.js | 24 (`.nvmrc`; `engines`: `>=24.0.0 <25`) |
| Next.js | 16.5.1 (App Router, output `standalone`) |
| React / React DOM | 19.3.1 |
| next-intl | ^4.17.3 |
| Tailwind CSS | ^4.3.5 (lewat `@tailwindcss/postcss`) |
| TypeScript | ^5 |
| Lainnya | framer-motion (animasi), lucide-react (ikon) |

## Menjalankan lokal

Prasyarat: Node.js 24 dan npm.

```bash
npm ci            # pasang dependency sesuai package-lock.json
npm run dev       # server pengembangan di http://localhost:3000
npm run build     # build produksi
npm run start     # jalankan hasil build
npm run lint      # ESLint
```

Untuk mencoba form kontak secara lokal, salin `.env.example` ke `.env.local` lalu isi nilainya (lihat [Variabel lingkungan](#variabel-lingkungan)). Tanpa konfigurasi kanal, situs tetap berjalan normal, hanya pengiriman form yang ditolak.

## Struktur folder

| Folder | Isi |
| --- | --- |
| `app/` | Halaman (App Router), `layout.tsx`, `globals.css` (design token Tailwind di `@theme`), `fonts.ts`, `robots.ts`, `sitemap.ts`, dan route handler `api/contact/route.ts`. |
| `components/` | Komponen bersama: navbar, footer, hero halaman, section kontak, grid dan section mitra, badge logo, JSON-LD, dan provider bahasa. |
| `data/` | Data konten terstruktur: `partners.ts` (mitra per kategori), `works.ts` (daftar pekerjaan), `socials.ts` (akun media sosial). |
| `lib/` | Utilitas: SEO dan metadata (`seo.ts`), base URL situs (`site.ts`), data perusahaan (`company.ts`), validasi dan klien form kontak, rate limit, deteksi IP klien. |
| `messages/` | Teks antarmuka dua bahasa: `id.json` (bahasa default) dan `en.json`. |
| `public/` | Aset statis: logo WIFACORP, ikon, gambar share, logo mitra (`partner-<id>.png`), dan foto. |

## Mengubah konten

**Teks halaman.** Semua teks ada di `messages/id.json` dan `messages/en.json`. Setiap perubahan harus dilakukan di kedua file dengan struktur key yang sama; jumlah key ID dan EN harus selalu sama. Cek cepat:

```bash
node -e "const f=(o,p='')=>Object.entries(o).flatMap(([k,v])=>v&&typeof v==='object'?f(v,p+k+'.'):[p+k]);const a=f(require('./messages/id.json')),b=f(require('./messages/en.json'));console.log('ID',a.length,'EN',b.length,a.filter(k=>!b.includes(k)),b.filter(k=>!a.includes(k)))"
```

Bahasa default adalah Indonesia dan itulah yang dirender saat build. Pergantian bahasa terjadi di browser (pilihan disimpan di `localStorage`), tanpa URL terpisah per bahasa.

**Mitra.** Daftar mitra ada di `data/partners.ts`, dikelompokkan per kategori (material suppliers, healthcare, general trading, agribusiness). Logo dibaca dari `public/partner-<id>.png` sesuai `id` entri. Opsi per entri:

- `featured`: logo ikut tampil di section Mitra pada halaman lain.
- `hidden`: entri tetap ada di data tetapi tidak ditampilkan.
- Entri tanpa nama dibuat dengan `placeholder(id)`; jangan mengisi nama yang belum dikonfirmasi.

**Pekerjaan.** Daftar pekerjaan ada di `workCategories` dalam `data/works.ts`; nama tampilannya di `messages/*.json` pada `Work.items.<key>`. Work Overview menampilkan maksimal 12 pekerjaan (`MAX_RECENT_WORKS`), diurutkan oleh `compareRecent`: tahun akhir menurun, lalu tahun awal menurun, lalu jumlah paket menurun, lalu `key` secara alfabetis.

**Media sosial.** Isi `url` di `data/socials.ts` hanya dengan akun resmi. Platform dengan `url: null` tidak ditampilkan; bila semuanya `null`, kolom media sosial di footer disembunyikan.

**Aset.** Simpan gambar di `public/` dan rujuk dengan path absolut (mis. `/konstruksi.jpg`). Gambar harus bebas hak cipta atau sudah berizin.

## Variabel lingkungan

Salin `.env.example` ke `.env.local` untuk lokal, atau isi di pengaturan environment platform deploy. Jangan commit nilai asli.

| Nama | Fungsi | Wajib | Dibaca |
| --- | --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Base URL publik tanpa slash di akhir (mis. `https://preview.wifacorp.com`). Dipakai untuk canonical, Open Graph, sitemap, robots, logo JSON-LD, `upgrade-insecure-requests` di CSP, dan origin yang diizinkan form kontak. Kosong = URL absolut dilewati tanpa error. | Ya untuk produksi | Build-time |
| `CSP_MODE` | `report-only` = CSP dikirim sebagai `Content-Security-Policy-Report-Only`. Kosong atau nilai lain = CSP ditegakkan. | Opsional | Build-time |
| `EMAILJS_SERVICE_ID` | ID service EmailJS (kanal utama form kontak). | Ya untuk kanal EmailJS | Runtime |
| `EMAILJS_TEMPLATE_ID` | ID template EmailJS. | Ya untuk kanal EmailJS | Runtime |
| `EMAILJS_PUBLIC_KEY` | Public key EmailJS. | Ya untuk kanal EmailJS | Runtime |
| `EMAILJS_PRIVATE_KEY` | Private key (access token) EmailJS bila "Use Private Key" diaktifkan. | Opsional | Runtime |
| `CONTACT_TO_EMAIL` | Alamat penerima bila template EmailJS memakai `{{to_email}}`. | Opsional | Runtime |
| `CONTACT_GSHEET_ENDPOINT` | URL Web App Google Apps Script (kanal cadangan, Google Sheets). | Ya untuk kanal Sheets | Runtime |
| `CONTACT_GSHEET_TOKEN` | Token rahasia yang diverifikasi Apps Script (dikirim sebagai `token`). Kosong = tanpa token. | Opsional | Runtime |
| `CONTACT_IP_HEADER` | Sumber IP klien untuk rate limit. Default `x-forwarded-for`; isi `x-real-ip` hanya bila proxy selalu menimpa header itu. | Opsional | Runtime |
| `CONTACT_TRUSTED_PROXY_HOPS` | Untuk `x-forwarded-for`: ambil hop ke-N dari kanan (1 sampai 10, default 1). | Opsional | Runtime |

Catatan:

- `NEXT_PUBLIC_SITE_URL` dan `CSP_MODE` dibaca saat `next build` (header keamanan dan metadata ikut tertanam di hasil build). Mengubahnya memerlukan build ulang; di Docker keduanya diteruskan sebagai build argument.
- Minimal satu kanal form kontak harus lengkap (tiga variabel EmailJS, atau `CONTACT_GSHEET_ENDPOINT`). Bila tidak ada kanal yang terkonfigurasi, `/api/contact` mengembalikan `503`.

## Form kontak

Browser mengirim form ke `/api/contact` (route handler di server). Kredensial hanya dibaca di server dan tidak pernah dikirim ke browser.

Kanal pengiriman, dicoba berurutan; kanal pertama yang berhasil sudah cukup:

1. EmailJS lewat REST API dari server (aktifkan "Allow EmailJS API for non-browser applications" di dashboard EmailJS).
2. Google Apps Script (Google Sheets) sebagai cadangan.

Bila semua kanal gagal, respons `502`. Batas waktu tiap kanal 10 detik.

Perlindungan:

- Cek origin: header `Origin` atau `Referer` harus cocok dengan host `NEXT_PUBLIC_SITE_URL` atau host permintaan (`403` bila tidak). Di luar produksi, localhost diizinkan.
- Hanya `POST` dengan `Content-Type: application/json` (`405` dan `415` untuk lainnya).
- Batas ukuran body 8 KB, diperiksa dari `Content-Length` dan saat membaca body (`413`).
- Rate limit 5 kiriman per 10 menit per IP tepercaya (`429` dengan `Retry-After`). Penyimpanan di memori per instance dan dibatasi jumlah entrinya; IP yang tidak bisa ditentukan berbagi satu kuota.
- Honeypot: field tersembunyi `website`. Bila terisi, respons sukses palsu dan pesan tidak dikirim.
- Validasi field di server: nama 2 sampai 100 karakter, email maksimal 254 karakter, pesan 10 sampai 2000 karakter.
- Respons tidak memuat detail internal. Log hanya mencatat jenis kejadian, tanpa nama, email, isi pesan, atau IP.

## Deploy

**Docker.** `Dockerfile` multi-stage berbasis `node:24.24-alpine`:

- `npm ci` sesuai `package-lock.json`, lalu `npm run build` dengan output `standalone`.
- Build argument: `NEXT_PUBLIC_SITE_URL` dan `CSP_MODE`.
- Runtime berjalan sebagai user non-root di port `3000` (`node server.js`).
- Healthcheck memanggil `/robots.txt` setiap 30 detik.
- `.dockerignore` mengecualikan file `.env*` (kecuali `.env.example`), dokumen internal, dan hasil build lokal.

**Coolify.** Pakai build pack Dockerfile dari branch `irene`.

- Isi `NEXT_PUBLIC_SITE_URL` dan `CSP_MODE` sebagai build variable.
- Isi variabel form kontak sebagai runtime variable.
- Untuk deploy awal, set `CSP_MODE=report-only`, periksa console browser di semua halaman, lalu kosongkan `CSP_MODE` dan deploy ulang supaya CSP ditegakkan.
- HSTS sengaja tidak dipasang di aplikasi; header itu diatur di reverse proxy (Traefik/Coolify).

## Keamanan

- Header keamanan diatur di `next.config.ts` untuk semua path:
  - CSP statis tanpa nonce, supaya semua halaman tetap prerender statis. Semua sumber daya berasal dari origin sendiri, `media-src 'none'`, dan `frame-ancestors 'none'`.
  - `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy` (semua fitur perangkat dimatikan), `X-Frame-Options: DENY`, dan `Cross-Origin-Opener-Policy`.
  - Header `X-Powered-By` dimatikan.
- Tidak ada skrip, font, atau CDN pihak ketiga di browser. EmailJS dan Google Apps Script hanya dipanggil dari server.
- Jangan commit file `.env` atau `.env.local`. Hanya `.env.example` (tanpa nilai asli) yang masuk repo.

## Catatan untuk kontributor

- Setiap teks baru wajib ada di `messages/id.json` dan `messages/en.json` dengan key yang sama.
- Jangan menambahkan tooltip di halaman.
- Gambar dan logo harus bebas hak cipta atau sudah berizin dari pemiliknya.
- Data yang belum dikonfirmasi (nama mitra, akun media sosial, detail pekerjaan) jangan dikarang; biarkan sebagai placeholder.
- Pastikan `npx tsc --noEmit` dan `npm run build` lolos, dan semua halaman tetap statis, sebelum membuka pull request.
