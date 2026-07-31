import type { LucideIcon } from "lucide-react";
import {
  BedDouble,
  Banknote,
  Building2,
  Coffee,
  Compass,
  Flag,
  Fuel,
  Hospital,
  Mountain,
  Pill,
  Shirt,
  Smartphone,
  Soup,
  Stethoscope,
  Store,
  UtensilsCrossed,
  Wrench,
} from "lucide-react";
import { KATEGORI_STYLES } from "@/components/ui/Badge";
import type { JenisFasilitas, JenisLokasi, Lokasi } from "@/data/lokasi";
import type { Locale } from "@/lib/i18n";
import {
  jenisFasilitasLabel,
  jenisLokasiLabel,
  kategoriDestinasiLabel,
  subJenisLabel,
} from "@/lib/labels";

// Ikon filter tingkat-atas (jenis lokasi) — dipakai di tab filter. Label
// terjemahannya lewat jenisLokasiLabel() di lib/labels.ts, bukan di sini.
export const JENIS_ICON: Record<JenisLokasi, LucideIcon> = {
  attraction: Mountain,
  amenities: UtensilsCrossed,
  accommodation: BedDouble,
  facility: Building2,
};

export function jenisMetaLabel(jenis: JenisLokasi, locale: Locale): string {
  return jenisLokasiLabel(jenis, locale);
}

export const FACILITY_ICON: Record<JenisFasilitas, LucideIcon> = {
  SPBU: Fuel,
  ATM: Banknote,
  Apotek: Pill,
  "Konter HP": Smartphone,
  Swalayan: Store,
  "Rumah Sakit": Hospital,
  Puskesmas: Stethoscope,
  Laundry: Shirt,
  Bengkel: Wrench,
  Lapangan: Flag,
};

// Ikon per-pin: attraction pakai ikon kategori yang sama dengan Badge di
// Card/halaman destinasi supaya konsisten, amenities/accommodation/facility
// pakai ikon sub-jenisnya sendiri.
export function lokasiIcon(lokasi: Lokasi): LucideIcon {
  switch (lokasi.jenis) {
    case "attraction":
      return KATEGORI_STYLES[lokasi.kategori].icon;
    case "amenities":
      if (lokasi.subJenis === "cafe") return Coffee;
      if (lokasi.subJenis === "warung") return Soup;
      return UtensilsCrossed;
    case "accommodation":
      return BedDouble;
    case "facility":
      return FACILITY_ICON[lokasi.jenisFasilitas];
    default:
      return Compass;
  }
}

// Label pendek untuk badge/list — attraction pakai nama kategori, facility
// pakai jenis fasilitasnya, yang lain pakai nama sub-jenisnya.
export function lokasiLabel(lokasi: Lokasi, locale: Locale): string {
  if (lokasi.jenis === "attraction") return kategoriDestinasiLabel(lokasi.kategori, locale);
  if (lokasi.jenis === "facility") return jenisFasilitasLabel(lokasi.jenisFasilitas, locale);
  return subJenisLabel(lokasi.subJenis, locale);
}
