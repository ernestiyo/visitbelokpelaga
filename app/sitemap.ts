import type { MetadataRoute } from "next";
import { desaList } from "@/data/desa";
import { destinasiList } from "@/data/destinasi";
import { localizedPath } from "@/lib/i18n";
import { SITE_URL } from "@/lib/metadata";

function entry(
  path: string,
  lastModified: Date,
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"],
  priority: number,
): MetadataRoute.Sitemap[number] {
  return {
    url: `${SITE_URL}${localizedPath(path, "id")}`,
    lastModified,
    changeFrequency,
    priority,
    alternates: {
      languages: {
        id: `${SITE_URL}${localizedPath(path, "id")}`,
        en: `${SITE_URL}${localizedPath(path, "en")}`,
        "x-default": `${SITE_URL}${localizedPath(path, "id")}`,
      },
    },
  };
}

// Halaman placeholder (/budaya) sengaja tidak dimasukkan sampai kontennya
// diisi oleh proker lain. /peta, /gastronomi, dan /panduan sudah punya
// konten sendiri jadi dimasukkan seperti halaman lain. Setiap entri
// mencakup kedua bahasa lewat alternates.languages (id tanpa prefix, en
// dengan prefix /en) — lihat lib/i18n.ts.
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticPages: MetadataRoute.Sitemap = [
    entry("/", now, "monthly", 1),
    entry("/destinasi", now, "weekly", 0.9),
    entry("/gastronomi", now, "monthly", 0.7),
    entry("/peta", now, "monthly", 0.6),
    entry("/panduan", now, "monthly", 0.6),
    entry("/tentang", now, "yearly", 0.3),
  ];

  const desaIndexPages: MetadataRoute.Sitemap = desaList.map((desa) =>
    entry(`/desa/${desa.slug}`, now, "monthly", 0.8),
  );

  const desaSlugs = Array.from(new Set(destinasiList.map((d) => d.desa)));
  const destinasiIndexPages: MetadataRoute.Sitemap = desaSlugs.map((desaSlug) =>
    entry(`/destinasi/${desaSlug}`, now, "weekly", 0.8),
  );

  const destinasiDetailPages: MetadataRoute.Sitemap = destinasiList.map((destinasi) =>
    entry(`/destinasi/${destinasi.desa}/${destinasi.slug}`, now, "monthly", 0.7),
  );

  return [
    ...staticPages,
    ...desaIndexPages,
    ...destinasiIndexPages,
    ...destinasiDetailPages,
  ];
}
