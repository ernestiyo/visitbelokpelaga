import type { StatusMusimJeruk } from "@/data/pertanian";
import type { KategoriDestinasi } from "@/data/destinasi";
import type { KategoriHidangan } from "@/data/gastronomi";
import type {
  JenisFasilitas,
  JenisLokasi,
  SubJenisAccommodation,
  SubJenisAmenities,
} from "@/data/lokasi";
import type { Locale } from "./i18n";

export const KATEGORI_DESTINASI_LABEL: Record<Locale, Record<KategoriDestinasi, string>> = {
  id: {
    Alam: "Alam",
    Budaya: "Budaya",
    Agro: "Agro",
    Petualangan: "Petualangan",
    Religi: "Religi",
    Panorama: "Panorama",
  },
  en: {
    Alam: "Nature",
    Budaya: "Culture",
    Agro: "Agro-tourism",
    Petualangan: "Adventure",
    Religi: "Religious",
    Panorama: "Scenic View",
  },
};

export function kategoriDestinasiLabel(kategori: KategoriDestinasi, locale: Locale): string {
  return KATEGORI_DESTINASI_LABEL[locale][kategori];
}

export const KATEGORI_HIDANGAN_LABEL: Record<Locale, Record<KategoriHidangan, string>> = {
  id: {
    "Hidangan Utama": "Hidangan Utama",
    "Jajanan Tradisional": "Jajanan Tradisional",
  },
  en: {
    "Hidangan Utama": "Main Dishes",
    "Jajanan Tradisional": "Traditional Snacks",
  },
};

export function kategoriHidanganLabel(kategori: KategoriHidangan, locale: Locale): string {
  return KATEGORI_HIDANGAN_LABEL[locale][kategori];
}

export const JENIS_LOKASI_LABEL: Record<Locale, Record<JenisLokasi, string>> = {
  id: {
    attraction: "Tempat Wisata",
    amenities: "Resto & Cafe",
    accommodation: "Akomodasi",
    facility: "Fasilitas Penunjang",
  },
  en: {
    attraction: "Attractions",
    amenities: "Restaurants & Cafés",
    accommodation: "Accommodation",
    facility: "Support Facilities",
  },
};

export function jenisLokasiLabel(jenis: JenisLokasi, locale: Locale): string {
  return JENIS_LOKASI_LABEL[locale][jenis];
}

export const JENIS_FASILITAS_LABEL: Record<Locale, Record<JenisFasilitas, string>> = {
  id: {
    SPBU: "SPBU",
    ATM: "ATM",
    Apotek: "Apotek",
    "Konter HP": "Konter HP",
    Swalayan: "Swalayan",
    "Rumah Sakit": "Rumah Sakit",
    Puskesmas: "Puskesmas",
    Laundry: "Laundry",
    Bengkel: "Bengkel",
    Lapangan: "Lapangan",
  },
  en: {
    SPBU: "Gas Station",
    ATM: "ATM",
    Apotek: "Pharmacy",
    "Konter HP": "Phone Kiosk",
    Swalayan: "Minimarket",
    "Rumah Sakit": "Hospital",
    Puskesmas: "Health Clinic",
    Laundry: "Laundry",
    Bengkel: "Repair Shop",
    Lapangan: "Sports Field",
  },
};

export function jenisFasilitasLabel(jenis: JenisFasilitas, locale: Locale): string {
  return JENIS_FASILITAS_LABEL[locale][jenis];
}

export const SUB_JENIS_AMENITIES_LABEL: Record<Locale, Record<SubJenisAmenities, string>> = {
  id: {
    resto: "Resto",
    cafe: "Cafe",
    warung: "Warung",
  },
  en: {
    resto: "Restaurant",
    cafe: "Café",
    warung: "Local Warung",
  },
};

export const SUB_JENIS_ACCOMMODATION_LABEL: Record<
  Locale,
  Record<SubJenisAccommodation, string>
> = {
  id: {
    hotel: "Hotel",
    homestay: "Homestay",
    villa: "Villa",
    resort: "Resort",
    glamping: "Glamping",
    "eco-lodge": "Eco-lodge",
  },
  en: {
    hotel: "Hotel",
    homestay: "Homestay",
    villa: "Villa",
    resort: "Resort",
    glamping: "Glamping",
    "eco-lodge": "Eco-lodge",
  },
};

export const STATUS_MUSIM_JERUK_LABEL: Record<Locale, Record<StatusMusimJeruk, string>> = {
  id: {
    "siaga-tinggi": "Siaga Tinggi",
    waspada: "Waspada",
    "musim-panen": "Musim Panen",
  },
  en: {
    "siaga-tinggi": "High Alert",
    waspada: "Caution",
    "musim-panen": "Harvest Season",
  },
};

export function statusMusimJerukLabel(status: StatusMusimJeruk, locale: Locale): string {
  return STATUS_MUSIM_JERUK_LABEL[locale][status];
}

export function subJenisLabel(
  subJenis: SubJenisAmenities | SubJenisAccommodation,
  locale: Locale,
): string {
  return (
    (SUB_JENIS_AMENITIES_LABEL[locale] as Record<string, string>)[subJenis] ??
    (SUB_JENIS_ACCOMMODATION_LABEL[locale] as Record<string, string>)[subJenis] ??
    subJenis
  );
}
