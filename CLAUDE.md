@AGENTS.md

# visitbelokpelaga.com — Project Bible

Baca file ini sebelum melakukan apapun. Ini adalah sumber kebenaran tunggal untuk project ini.

---

## Overview
Website pariwisata untuk Desa Wisata Pelaga dan Belok/Sidan, Kecamatan Petang,
Kabupaten Badung, Bali. Dibuat dalam rangka KKN-PPM UGM 2026.

Primary user: wisatawan calon pengunjung.
Secondary user: akademisi, masyarakat umum.

---

## Tech Stack
- Framework: Next.js 15 (App Router)
- Language: TypeScript (strict)
- Styling: Tailwind CSS 4
- Package manager: Bun
- Deploy: Vercel
- Domain: visitbelokpelaga.com

## Libraries yang boleh digunakan
- lucide-react — semua icon, TIDAK BOLEH install icon library lain
- embla-carousel-react — carousel/slider
- leaflet + react-leaflet — peta interaktif
- mdx-bundler + gray-matter — konten MDX
- recharts — visualisasi data

## DILARANG install
- @mui/material atau library UI component berat lainnya
- react-icons, primeicons, atau icon library selain lucide-react
- Apapun yang belum ada di list di atas tanpa konfirmasi dulu

---

## Sitemap

### Proker 1 — dibangun sekarang
/ → homepage
/destinasi → index semua spot wisata
/destinasi/pelaga → index spot Pelaga
/destinasi/pelaga/[slug] → halaman destinasi individual
/destinasi/belok-sidan → index spot Belok Sidan
/destinasi/belok-sidan/[slug] → halaman destinasi individual
/desa/pelaga → profil Desa Pelaga
/desa/belok-sidan → profil Desa Belok Sidan
/budaya → video etnografi, kearifan lokal petani jeruk, kalender musim,
  ringkasan Kebun Sehat, teaser program budaya lain yang belum berjalan
/tentang → tentang KKN-PPM UGM 2026

### Bilingual (ID/EN)
`proxy.ts` me-rewrite SEMUA path (termasuk yang tanpa konten khusus) ke
`/id/...` secara internal, jadi setiap halaman WAJIB hidup di dalam
`app/[locale]/...` supaya bisa diakses — sebuah halaman di `/app/<route>`
yang sejajar dengan `[locale]` tidak akan pernah ter-render. Karena itu
setiap route di atas punya dua bahasa: Indonesia tanpa prefix (default,
mis. `/destinasi`) dan Inggris dengan prefix `/en` (mis.
`/en/destinasi`). Ditangani lewat `proxy.ts` (pengganti `middleware.ts` di
versi Next.js ini) yang me-rewrite path tanpa prefix ke `/id/...` secara
internal. Lihat `lib/i18n.ts` (`localizedPath`, `switchLocalePath`),
`dictionaries/` (UI chrome), dan `translations/*.en.ts` (konten data yang
diterjemahkan, digabung ke data ID lewat helper `localizeX()`/`localizedXList()`
per file).

---

## Folder Structure
/app
/[locale]    → wrapper locale ("id" | "en"), lihat bagian Bilingual di atas
/destinasi
/[desa]
/[slug]
page.tsx
page.tsx
page.tsx
/desa
/[slug]
page.tsx
/peta/page.tsx
/budaya/page.tsx
/gastronomi/page.tsx
/panduan/page.tsx
/tentang/page.tsx
layout.tsx
page.tsx
not-found.tsx
globals.css        → tetap di root /app, diimpor dari [locale]/layout.tsx
sitemap.ts          → tetap di root /app, sitemap.xml satu-satunya untuk semua locale
robots.ts
manifest.ts
proxy.ts            → di root proyek (sejajar /app), bukan di dalam /app
/dictionaries  → UI chrome per bahasa (id.ts, en.ts) + getDictionary()
/translations  → konten /data yang diterjemahkan ke Inggris (*.en.ts)
/components
/ui          → base components (Button, Card, Badge, dll)
/layout      → Navbar, Footer, Section
/sections    → section-level components per halaman
/content
/destinasi
/pelaga    → [slug].mdx
/belok-sidan → [slug].mdx
/desa
pelaga.mdx
belok-sidan.mdx
/lib
mdx.ts
metadata.ts  → helper generateMetadata
schema.ts    → helper JSON-LD
/data
destinasi.ts → master data semua spot wisata
desa.ts      → master data dua desa
/public
/images
/destinasi
/desa
/hero

---

## Design System

### Filosofi — "Editorial Travelogue"
Tidak monoton, tidak generic. Menghindari tampilan template wisata biasa.
Kanvas cream mendominasi (≥70% dari setiap halaman) — dark, gold, dan red
dipakai sebagai aksen presisi, BUKAN blok latar penuh yang diulang per section.
Section tidak boleh berdiri sendiri-sendiri sebagai blok solid berurutan;
foto dan teks boleh overlap/bleed melewati batas section, dan kolom asimetris
adalah default untuk section dua-kolom — bukan pengecualian sesekali.

### Color Palette
```css
/* Dark — hijau tua hampir hitam, identitas utama */
--color-dark-900: #081910
--color-dark-800: #0f1e11
--color-dark-700: #162817
--color-dark-50: #f0f4f1

/* Gold — aksen utama */
--color-gold-50: #fffdf0
--color-gold-400: #fad75a
--color-gold-500: #f0c635
--color-gold-600: #d4a800

/* Red — aksen sekunder, sangat terbatas pemakaiannya */
--color-red-50: #fdf2f2
--color-red-500: #b91c1c
--color-red-700: #9e1818

/* Cream — netral hangat, kanvas utama */
--color-cream-50: #fafaf8
--color-cream-100: #f5f3ee
--color-cream-200: #eae7e0
--color-cream-500: #6b6b5e
```

**Aturan pemakaian warna** (bagian yang sebelumnya hilang dari dokumen ini):
- **Cream** — kanvas utama, dipakai di ≥70% area tiap halaman. Default background
  untuk section, kecuali Hero (lihat pengecualian di bawah).
- **Dark-900** — aksen teks/garis/blok kecil (angka besar, rule, footer, satu
  foto-tint di Hero). Hindari dipakai sebagai `bg-*` full-bleed di section body.
- **Gold-400** — tepat SATU aksen kecil per section: satu rule/hairline, satu
  angka, atau satu link underline. Bukan warna dominan/background section.
- **Red-500/700** — HANYA satu momen tajam di seluruh situs (mis. satu angka
  urut besar di satu titik homepage). Tidak dipakai di badge/pill/CTA rutin.
- **Pengecualian Hero**: Hero boleh tetap full-bleed dark sebagai satu momen
  pembuka yang kuat sebelum body editorial cream dimulai — bukan pelanggaran
  aturan cream-dominan, melainkan satu-satunya blok gelap penuh yang disengaja
  (Footer boleh jadi pasangannya sebagai penutup, dark-open/dark-close).

### Typography
- **Display (Sanggar)** — dipakai BESAR sebagai elemen grafis/layout, bukan
  cuma judul. Di momen tertentu (Hero, angka urut besar) boleh mengambil
  >50% lebar viewport, seperti masthead majalah.
- **Body (Konkhmer Sleokchher)** — porsinya dikecilkan, dominan untuk
  caption/meta/body kecil. Hindari paragraf panjang berukuran besar.
- **Caption** — untuk label, badge, info praktis.

### Prinsip Layout
- Section TIDAK BOLEH jadi blok full-viewport solid berurutan yang seragam
  (pola lama yang harus dihindari)
- Overlap & bleed antar section adalah DEFAULT: foto/teks boleh menembus
  batas section lewat negative margin + z-index stacking
- Kolom asimetris (mis. 1/3–2/3, offset, bukan center) adalah default untuk
  section dua-kolom
- TIDAK semua section pakai card grid yang sama
- Ornamen dipakai kecil & presisi — sebagai bullet/rule/pemisah, BUKAN
  watermark/background besar
- Whitespace generous — tidak padat
- Setiap halaman destinasi harus terasa seperti "cerita", bukan "listing"

---

## SEO & GEO Rules (WAJIB di setiap halaman)

1. `generateMetadata` — title dan description unik per halaman
2. JSON-LD schema — minimal TouristAttraction + FAQPage di halaman destinasi
3. Alt text — semua `<img>` dan `next/image` WAJIB alt text deskriptif dalam Bahasa Indonesia
4. URL — slug dalam Bahasa Indonesia, lowercase, hyphen-separated
5. Canonical URL — wajib di metadata
6. `sitemap.ts` — include semua halaman kecuali placeholder
7. `robots.ts` — allow semua kecuali /api

## Rendering Strategy
- Semua halaman: SSG (generateStaticParams) — TIDAK ada client-side fetch untuk konten
- Exception: komponen interaktif (peta, carousel) boleh client component

---

## Konten Dua Desa

### Desa Pelaga
- Lokasi: Kecamatan Petang, Kabupaten Badung, Bali
- Ketinggian: 700–800 mdpl
- Jarak: 45 km dari Denpasar, ~30 menit dari Ubud
- Spot utama: Air Terjun Nungnung, Pelaga Eco Park, Gunung Catur/Pura Puncak Mangu,
  Agro Farming & Cultural Hub, Trekking Semanik, Bali Jhon Swing, Desa Wisata Pucak Tinggan
- Komoditas: asparagus, kopi, jeruk, alpukat

### Desa Belok/Sidan
- Lokasi: Kecamatan Petang, Kabupaten Badung, Bali (utara Pelaga)
- Ketinggian: 1.500 mdpl
- Akses: melalui Desa Pelaga via Jembatan Tukad Bangkung
- Spot utama: Ladang Bunga Gumitir, Air Terjun Sudamala, Jembatan Tukad Bangkung,
  Trekking Hutan, Kebun Jeruk & Kopi
- Komoditas: jeruk, kopi, sayuran, bunga gumitir

---

## Komponen yang perlu ada sebelum mulai halaman
1. Navbar — sticky, glassmorphism subtle, 5 item: Destinasi · Budaya · Gastronomi · Panduan · Peta
2. Footer — link desa, link halaman, kredit KKN
3. Button — variant: primary (gold), secondary (outline), ghost
4. Card — variant: destinasi, desa
5. Badge — untuk kategori (Alam, Budaya, Kuliner, dll)
6. Section — wrapper dengan padding konsisten
7. SectionHeader — judul section dengan style konsisten

---

## Hal yang TIDAK BOLEH dilakukan
- Jangan pakai warna biru generik sebagai primary color
- Jangan layout card grid semua halaman
- Jangan hardcode konten di JSX — semua konten dari /data atau /content
- Jangan lupa alt text
- Jangan install library tanpa konfirmasi