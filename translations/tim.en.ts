import type { AnggotaTim } from "@/data/tim";
import { timList } from "@/data/tim";
import type { Locale } from "@/lib/i18n";

// Study-program and faculty names repeat heavily across the 30-member
// roster, so they're translated once as a glossary rather than per row.
export const PRODI_LABEL_EN: Record<string, string> = {
  "Antropologi Budaya": "Cultural Anthropology",
  "Sastra Arab": "Arabic Literature",
  "Teknik Biomedis": "Biomedical Engineering",
  "Pembangunan Wilayah": "Regional Development",
  "Ekonomi Pertanian dan Agrobisnis": "Agricultural Economics and Agribusiness",
  "Bisnis Perjalanan Pariwisata": "Tourism Travel Business",
  Farmasi: "Pharmacy",
  Kehutanan: "Forestry",
  "Pengembangan Produk Agroindustri": "Agro-industrial Product Development",
  "Bahasa dan Sastra Indonesia": "Indonesian Language and Literature",
  "Teknik Industri": "Industrial Engineering",
  "Ilmu Keperawatan": "Nursing Science",
  "Higiene Gigi": "Dental Hygiene",
  Manajemen: "Management",
  "Manajemen Kebijakan Publik": "Public Policy Management",
  "Teknik Pengelolaan dan Perawatan Alat Berat":
    "Heavy Equipment Management and Maintenance Engineering",
  "Ilmu dan Industri Peternakan": "Animal Science and Industry",
  "Kedokteran Hewan": "Veterinary Medicine",
  "Manajemen dan Penilaian Properti": "Property Management and Valuation",
  "Perencanaan Wilayah dan Kota": "Urban and Regional Planning",
  "Teknik Mesin": "Mechanical Engineering",
  Biologi: "Biology",
  "Elektronika dan Instrumentasi": "Electronics and Instrumentation",
  "Teknik Sipil": "Civil Engineering",
  "Teknologi Rekayasa Perangkat Lunak": "Software Engineering Technology",
};

export const FAKULTAS_LABEL_EN: Record<string, string> = {
  "Ilmu Budaya": "Cultural Sciences",
  Teknik: "Engineering",
  Geografi: "Geography",
  Pertanian: "Agriculture",
  Vokasi: "Vocational School",
  Farmasi: "Pharmacy",
  Kehutanan: "Forestry",
  "Kedokteran, Kesehatan Masyarakat dan Keperawatan":
    "Medicine, Public Health and Nursing",
  "Kedokteran Gigi": "Dentistry",
  "Ekonomika dan Bisnis": "Economics and Business",
  "Ilmu Sosial dan Ilmu Politik": "Social and Political Sciences",
  Peternakan: "Animal Science",
  "Kedokteran Hewan": "Veterinary Medicine",
  Biologi: "Biology",
  "Ilmu Matematika dan Pengetahuan Alam": "Mathematics and Natural Sciences",
};

// Keyed by `nama` — data/tim.ts has no id/slug field, and the app already
// uses `nama` as the React list key for this data.
export const kontribusiWebsiteEn: Record<string, string> = {
  "Dahayu Sasmita Dharma":
    "Writes village ethnography and folklore through PARIWISASTRA and researches citrus plant disease, while directing this site's overall content and design.",
  "Khansa Fauziyah Amany":
    "Writes Cerita Rasa, a documentation of Belok/Sidan and Pelaga's food culture that forms the basis of this site's Gastronomy page.",
  "Ravelina Adia":
    "Put together the Travel Pattern Guidebook and Calendar of Event, then became this site's lead consultant on content and typography — tourism IS her field, after all.",
  "Mazaya Syahida Yudhianto":
    "Catalogued Belok/Sidan's oral traditions and literature, and documented village life through the Sidan-Scrolling documentary video.",
  "Reyson Simbolon": "Built WISATA+, a visitor satisfaction analysis program for the area.",
  "Dehya Bisma Rifani":
    "Interviewed residents for Suwara Desa and recorded visual ethnography of local culture through For Your Pelaga.",
  "Bamma Agasta Fazli Fayazzaim":
    'Created the "Kebun Sehat" (Healthy Garden) visual guide for resident farming education.',
  "Muhammad Ernestiyo Guevara": "Built the website.",
};

export function localizeAnggota(anggota: AnggotaTim, locale: Locale): AnggotaTim {
  if (locale === "id") return anggota;
  return {
    ...anggota,
    prodi: PRODI_LABEL_EN[anggota.prodi] ?? anggota.prodi,
    fakultas: FAKULTAS_LABEL_EN[anggota.fakultas] ?? anggota.fakultas,
    kontribusiWebsite: anggota.kontribusiWebsite
      ? (kontribusiWebsiteEn[anggota.nama] ?? anggota.kontribusiWebsite)
      : undefined,
  };
}

export function localizedTimList(locale: Locale): AnggotaTim[] {
  return timList.map((anggota) => localizeAnggota(anggota, locale));
}
