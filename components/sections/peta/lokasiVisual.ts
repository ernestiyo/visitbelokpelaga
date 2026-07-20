import type { LucideIcon } from "lucide-react";
import { BedDouble, Coffee, Compass, Mountain, UtensilsCrossed } from "lucide-react";
import { KATEGORI_STYLES } from "@/components/ui/Badge";
import type { JenisLokasi, Lokasi } from "@/data/lokasi";

export interface JenisMeta {
  label: string;
  icon: LucideIcon;
}

// Ikon & label filter tingkat-atas (jenis lokasi) — dipakai di tab filter.
export const JENIS_META: Record<JenisLokasi, JenisMeta> = {
  attraction: { label: "Tempat Wisata", icon: Mountain },
  amenities: { label: "Resto & Cafe", icon: UtensilsCrossed },
  accommodation: { label: "Akomodasi", icon: BedDouble },
};

// Ikon per-pin: attraction pakai ikon kategori yang sama dengan Badge di
// Card/halaman destinasi supaya konsisten, amenities/accommodation pakai
// ikon sub-jenisnya sendiri.
export function lokasiIcon(lokasi: Lokasi): LucideIcon {
  switch (lokasi.jenis) {
    case "attraction":
      return KATEGORI_STYLES[lokasi.kategori].icon;
    case "amenities":
      return lokasi.subJenis === "cafe" ? Coffee : UtensilsCrossed;
    case "accommodation":
      return BedDouble;
    default:
      return Compass;
  }
}

const SUB_JENIS_LABEL: Record<string, string> = {
  resto: "Resto",
  cafe: "Cafe",
  hotel: "Hotel",
  homestay: "Homestay",
  villa: "Villa",
};

// Label pendek untuk badge/list — attraction pakai nama kategori, yang lain
// pakai nama sub-jenisnya.
export function lokasiLabel(lokasi: Lokasi): string {
  if (lokasi.jenis === "attraction") return lokasi.kategori;
  return SUB_JENIS_LABEL[lokasi.subJenis] ?? JENIS_META[lokasi.jenis].label;
}
