import { destinasiList } from "@/data/destinasi";
import { lokasiList } from "@/data/lokasi";
import type { PanduanTujuan } from "@/data/panduan";

/** "info" (mis. "Berangkat dari Denpasar/Ubud") sengaja tidak punya tautan. */
export function resolveTujuanHref(tujuan: PanduanTujuan): string | null {
  if (tujuan.tipe === "destinasi") return `/destinasi/${tujuan.desa}/${tujuan.slug}`;
  if (tujuan.tipe === "lokasi") return `/peta?lokasi=${tujuan.slug}`;
  return null;
}

export function resolveTujuanLabel(tujuan: PanduanTujuan): string {
  if (tujuan.tipe === "destinasi") {
    return destinasiList.find((d) => d.slug === tujuan.slug)?.nama ?? tujuan.slug;
  }
  if (tujuan.tipe === "lokasi") {
    return lokasiList.find((l) => l.slug === tujuan.slug)?.nama ?? tujuan.slug;
  }
  return "";
}
