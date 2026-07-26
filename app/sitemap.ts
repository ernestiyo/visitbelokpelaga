import type { MetadataRoute } from "next";
import { desaList } from "@/data/desa";
import { destinasiList } from "@/data/destinasi";
import { SITE_URL } from "@/lib/metadata";

// Halaman placeholder (/budaya) sengaja tidak dimasukkan sampai kontennya
// diisi oleh proker lain. /peta, /gastronomi, dan /panduan sudah punya
// konten sendiri jadi dimasukkan seperti halaman lain.
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/destinasi`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/gastronomi`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/peta`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${SITE_URL}/panduan`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${SITE_URL}/tentang`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  const desaIndexPages: MetadataRoute.Sitemap = desaList.map((desa) => ({
    url: `${SITE_URL}/desa/${desa.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const desaSlugs = Array.from(new Set(destinasiList.map((d) => d.desa)));
  const destinasiIndexPages: MetadataRoute.Sitemap = desaSlugs.map(
    (desaSlug) => ({
      url: `${SITE_URL}/destinasi/${desaSlug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    }),
  );

  const destinasiDetailPages: MetadataRoute.Sitemap = destinasiList.map(
    (destinasi) => ({
      url: `${SITE_URL}/destinasi/${destinasi.desa}/${destinasi.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    }),
  );

  return [
    ...staticPages,
    ...desaIndexPages,
    ...destinasiIndexPages,
    ...destinasiDetailPages,
  ];
}
