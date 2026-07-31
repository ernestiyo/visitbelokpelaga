import type { PanduanTujuan } from "@/data/panduan";
import { localizedDestinasiList } from "@/translations/destinasi.en";
import { localizedLokasiList } from "@/translations/lokasi.en";
import type { Locale } from "./i18n";
import { localizedPath } from "./i18n";

/** "info" (mis. "Berangkat dari Denpasar/Ubud") sengaja tidak punya tautan. */
export function resolveTujuanHref(tujuan: PanduanTujuan, locale: Locale): string | null {
  if (tujuan.tipe === "destinasi") {
    return localizedPath(`/destinasi/${tujuan.desa}/${tujuan.slug}`, locale);
  }
  if (tujuan.tipe === "lokasi") {
    return localizedPath(`/peta?lokasi=${tujuan.slug}`, locale);
  }
  return null;
}

export function resolveTujuanLabel(tujuan: PanduanTujuan, locale: Locale): string {
  if (tujuan.tipe === "destinasi") {
    return (
      localizedDestinasiList(locale).find((d) => d.slug === tujuan.slug)?.nama ?? tujuan.slug
    );
  }
  if (tujuan.tipe === "lokasi") {
    return localizedLokasiList(locale).find((l) => l.slug === tujuan.slug)?.nama ?? tujuan.slug;
  }
  return "";
}
