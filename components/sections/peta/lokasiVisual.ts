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

export interface JenisMeta {
  label: string;
  icon: LucideIcon;
}

// Ikon & label filter tingkat-atas (jenis lokasi) — dipakai di tab filter.
export const JENIS_META: Record<JenisLokasi, JenisMeta> = {
  attraction: { label: "Tempat Wisata", icon: Mountain },
  amenities: { label: "Resto & Cafe", icon: UtensilsCrossed },
  accommodation: { label: "Akomodasi", icon: BedDouble },
  facility: { label: "Fasilitas Penunjang", icon: Building2 },
};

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

const SUB_JENIS_LABEL: Record<string, string> = {
  resto: "Resto",
  cafe: "Cafe",
  warung: "Warung",
  hotel: "Hotel",
  homestay: "Homestay",
  villa: "Villa",
  resort: "Resort",
  glamping: "Glamping",
  "eco-lodge": "Eco-lodge",
};

// Label pendek untuk badge/list — attraction pakai nama kategori, facility
// pakai jenis fasilitasnya, yang lain pakai nama sub-jenisnya.
export function lokasiLabel(lokasi: Lokasi): string {
  if (lokasi.jenis === "attraction") return lokasi.kategori;
  if (lokasi.jenis === "facility") return lokasi.jenisFasilitas;
  return SUB_JENIS_LABEL[lokasi.subJenis] ?? JENIS_META[lokasi.jenis].label;
}
