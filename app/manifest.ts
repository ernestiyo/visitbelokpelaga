import type { MetadataRoute } from "next";

// Manifest itu satu file untuk seluruh situs (bukan per-locale) — nama
// brand dipakai apa adanya karena sudah netral di kedua bahasa.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Visit Belok Pelaga",
    short_name: "Belok Pelaga",
    description:
      "Desa Wisata Pelaga & Belok/Sidan, Kecamatan Petang, Kabupaten Badung, Bali.",
    start_url: "/",
    display: "standalone",
    background_color: "#fafaf8",
    theme_color: "#081910",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
