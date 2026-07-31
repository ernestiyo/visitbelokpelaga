import type { Metadata } from "next";
import type { Locale } from "./i18n";
import { DEFAULT_LOCALE, localizedPath } from "./i18n";

export const SITE_NAME = "Visit Belok Pelaga";
export const SITE_URL = "https://visitbelokpelaga.com";
export const DEFAULT_OG_IMAGE = "/images/hero/og-default.jpg";

export interface GeneratePageMetadataOptions {
  /** Judul halaman, tanpa nama situs — template di root layout menambahkannya otomatis */
  title: string;
  /** Meta description, idealnya 1-2 kalimat sesuai konten halaman */
  description: string;
  /** Path relatif halaman TANPA prefix locale, contoh: "/destinasi/pelaga/air-terjun-nungnung" */
  path: string;
  locale: Locale;
  /** Path gambar OG relatif terhadap metadataBase, default ke gambar OG situs */
  ogImage?: string;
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
  ogImage = DEFAULT_OG_IMAGE,
}: GeneratePageMetadataOptions): Metadata {
  const socialTitle = `${title} | ${SITE_NAME}`;
  const canonicalPath = localizedPath(path, locale);
  const otherLocale: Locale = locale === "en" ? "id" : "en";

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
      images: [{ url: ogImage }],
      locale: OG_LOCALE[locale],
      alternateLocale: OG_LOCALE[otherLocale],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [ogImage],
    },
  };
}
