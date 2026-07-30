import type { Metadata } from "next";

export const SITE_NAME = "Visit Belok Pelaga";
export const SITE_URL = "https://visitbelokpelaga.com";
export const DEFAULT_OG_IMAGE = "/images/hero/og-default.jpg";

export interface GeneratePageMetadataOptions {
  /** Judul halaman, tanpa nama situs — template di root layout menambahkannya otomatis */
  title: string;
  /** Meta description, idealnya 1-2 kalimat sesuai konten halaman */
  description: string;
  /** Path relatif halaman, contoh: "/destinasi/pelaga/air-terjun-nungnung" */
  path: string;
  /** Path gambar OG relatif terhadap metadataBase, default ke gambar OG situs */
  ogImage?: string;
}

export function generatePageMetadata({
  title,
  description,
  path,
  ogImage = DEFAULT_OG_IMAGE,
}: GeneratePageMetadataOptions): Metadata {
  const socialTitle = `${title} | ${SITE_NAME}`;

  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: socialTitle,
      description,
      url: path,
      siteName: SITE_NAME,
      images: [{ url: ogImage }],
      locale: "id_ID",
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
