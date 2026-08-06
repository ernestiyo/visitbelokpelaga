import type { Metadata } from "next";
import type { Locale } from "./i18n";
import { DEFAULT_LOCALE, localizedPath } from "./i18n";

export const SITE_NAME = "Visit Belok Pelaga";
export const SITE_URL = "https://visitbelokpelaga.com";
// Fallback untuk route yang TIDAK punya opengraph-image.tsx sendiri (lihat
// lib/og.ts) — dipakai apa adanya, sekadar foto asli (bukan kartu bermerek).
const DEFAULT_OG_IMAGE = "/images/legacy/foto-objek-wisata/tukad-bangkung-edited-hero.webp";

export interface GeneratePageMetadataOptions {
  /** Judul halaman, tanpa nama situs — template di root layout menambahkannya otomatis */
  title: string;
  /** Meta description, idealnya 1-2 kalimat sesuai konten halaman */
  description: string;
  /** Path relatif halaman TANPA prefix locale, contoh: "/destinasi/pelaga/air-terjun-nungnung" */
  path: string;
  locale: Locale;
  /**
   * Set `false` HANYA kalau route ini punya opengraph-image.tsx sendiri di
   * folder page.tsx yang sama (mis. destinasi/[desa]/[slug], desa/[slug],
   * homepage — lihat app/[locale]/**\/opengraph-image.tsx). Next.js
   * memberi metadata eksplisit (field `images` di sini) prioritas di atas
   * file convention tsb, dan — sudah diverifikasi lewat build — file
   * convention di folder ANCESTOR TIDAK diwariskan ke route sibling/cucu
   * di fork Next.js 16 ini, jadi tiap route lain tetap butuh fallback manual.
   */
  useDefaultOgImage?: boolean;
}

const OG_LOCALE: Record<Locale, string> = {
  id: "id_ID",
  en: "en_US",
};

export function generatePageMetadata({
  title,
  description,
  path,
  locale,
  useDefaultOgImage = true,
}: GeneratePageMetadataOptions): Metadata {
  const socialTitle = `${title} | ${SITE_NAME}`;
  const canonicalPath = localizedPath(path, locale);
  const otherLocale: Locale = locale === "en" ? "id" : "en";
  // `images` HARUS benar-benar tidak ada di object (bukan cuma undefined)
  // supaya Next.js jatuh ke file convention opengraph-image.tsx — key yang
  // ada dengan value undefined tetap dianggap "diset" dan memblokir fallback.
  const images = useDefaultOgImage ? [DEFAULT_OG_IMAGE] : null;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalPath,
      languages: {
        id: localizedPath(path, "id"),
        en: localizedPath(path, "en"),
        "x-default": localizedPath(path, DEFAULT_LOCALE),
      },
    },
    openGraph: {
      title: socialTitle,
      description,
      url: canonicalPath,
      siteName: SITE_NAME,
      ...(images ? { images: images.map((url) => ({ url })) } : {}),
      locale: OG_LOCALE[locale],
      alternateLocale: OG_LOCALE[otherLocale],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      ...(images ? { images } : {}),
    },
  };
}
