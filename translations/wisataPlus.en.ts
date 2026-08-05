import type { AspekKepuasan, AspekNarasi, RentangKategori } from "@/data/wisataPlus";
import {
  aspekDitingkatkanList,
  aspekKepuasanList,
  aspekDisukaiList,
  csiCatatanInterval,
  csiKategori,
  csiKategoriRanges,
  insightParagraph,
  periodeSurvei,
  programOverviewParagraf,
  skorKategoriRanges,
} from "@/data/wisataPlus";
import type { Locale } from "@/lib/i18n";

// EN copy below is machine-translated pending native-speaker review (same
// status as the rest of the site's EN content), see project memory.

const programOverviewParagrafEn: string[] = [
  "WISATA+ (Wisata Satisfaction Analytics Program) is a work program that measures visitor satisfaction with tourist destinations in Desa Pelaga through a questionnaire. It collects data on visitors' experience across several aspects, from the beauty of destinations and cleanliness to facilities, local-business service, and how welcoming the community is.",
  "Visitor satisfaction is one indicator of how well a tourist destination is being managed. The survey results show which aspects already meet visitor expectations and which still need improvement. The data collected is turned into data-driven recommendations for village management, and published here as material for evaluation and sustainable tourism development.",
];

export function localizedProgramOverviewParagraf(locale: Locale): string[] {
  return locale === "id" ? programOverviewParagraf : programOverviewParagrafEn;
}

// --- Hasil Analisis Kepuasan ---

const kategoriEn: Record<string, string> = {
  "Sangat Baik": "Very Good",
  Baik: "Good",
  "Cukup Baik": "Fairly Good",
};

const aspekLabelEn: Record<string, string> = {
  "keramahan-masyarakat": "Community friendliness",
  "kepuasan-keseluruhan": "Overall satisfaction",
  "keindahan-destinasi": "Beauty of destinations",
  "pelayanan-umkm": "Local-business (UMKM) service",
  "kualitas-produk-lokal": "Quality of local products",
  "harga-produk": "Fairness of product prices",
  kebersihan: "Cleanliness of the tourist area",
  "kemudahan-akses": "Ease of access",
  "fasilitas-umum": "Public facilities",
  "papan-informasi": "Signage/information boards",
  "tempat-sampah": "Availability of trash bins",
};

export function localizedAspekKepuasanList(locale: Locale): AspekKepuasan[] {
  if (locale === "id") return aspekKepuasanList;
  return aspekKepuasanList.map((aspek) => ({
    ...aspek,
    label: aspekLabelEn[aspek.id] ?? aspek.label,
    kategori: kategoriEn[aspek.kategori] ?? aspek.kategori,
  }));
}

const csiKategoriEn = "Very Good / Very Satisfied";

export function localizedCsiKategori(locale: Locale): string {
  return locale === "id" ? csiKategori : csiKategoriEn;
}

const csiCatatanIntervalEn: string =
  "The score interval starts at 1.00, not 0.00, because respondents had to enter a minimum score of 1 when filling out the form (0 wasn't allowed). Each class range is calculated as (upper bound − lower bound) ÷ number of classes: (5 − 1) ÷ 5 = 0.8 per class.";

export function localizedCsiCatatanInterval(locale: Locale): string {
  return locale === "id" ? csiCatatanInterval : csiCatatanIntervalEn;
}

const skorKategoriRangesEn: RentangKategori[] = [
  { rentang: "1.00 – 1.80", kategori: "Very Poor / Very Dissatisfied" },
  { rentang: "1.81 – 2.60", kategori: "Poor / Dissatisfied" },
  { rentang: "2.61 – 3.40", kategori: "Fair" },
  { rentang: "3.41 – 4.20", kategori: "Good / Satisfied" },
  { rentang: "4.21 – 5.00", kategori: "Very Good / Very Satisfied" },
];

export function localizedSkorKategoriRanges(locale: Locale): RentangKategori[] {
  return locale === "id" ? skorKategoriRanges : skorKategoriRangesEn;
}

const csiKategoriRangesEn: RentangKategori[] = [
  { rentang: "81% – 100%", kategori: "Very Satisfied" },
  { rentang: "66% – 80%", kategori: "Satisfied" },
  { rentang: "51% – 65%", kategori: "Fairly Satisfied" },
  { rentang: "35% – 50%", kategori: "Less Satisfied" },
  { rentang: "0% – 34%", kategori: "Dissatisfied" },
];

export function localizedCsiKategoriRanges(locale: Locale): RentangKategori[] {
  return locale === "id" ? csiKategoriRanges : csiKategoriRangesEn;
}

// --- Yang paling disukai & yang perlu ditingkatkan ---

const aspekDisukaiEn: Record<string, Pick<AspekNarasi, "judul" | "deskripsi">> = {
  "lingkungan-suasana": {
    judul: "Environment and Atmosphere",
    deskripsi:
      "Visitors greatly appreciate the cool, crisp air and the village atmosphere, which never feels too crowded.",
  },
  "keramahan-penduduk": {
    judul: "Friendliness of Residents",
    deskripsi: "The warmth of the local community is one of the aspects visitors like most.",
  },
  "keindahan-alam": {
    judul: "Natural Beauty and Attractions",
    deskripsi:
      "Visitors enjoy the natural scenery in general, including specific attractions like Penikit Waterfall, Nungnung Waterfall, and Sidan Dam.",
  },
  "kuliner-fasilitas": {
    judul: "Local Food and Facilities",
    deskripsi: "Visitors appreciate the local cuisine as well as the supporting facilities available in the area.",
  },
};

export function localizedAspekDisukaiList(locale: Locale): AspekNarasi[] {
  if (locale === "id") return aspekDisukaiList;
  return aspekDisukaiList.map((aspek) => ({ ...aspek, ...aspekDisukaiEn[aspek.id] }));
}

const aspekDitingkatkanEn: Record<string, Pick<AspekNarasi, "judul" | "deskripsi">> = {
  "infrastruktur-penerangan": {
    judul: "Infrastructure and Lighting",
    deskripsi:
      "Street lighting needs improvement, along with better road access to attractions and more reflectors or road barriers for visitor safety.",
  },
  "kebersihan-fasilitas-umum": {
    judul: "Cleanliness and Public Facilities",
    deskripsi: "More trash bins are needed across the tourist area, along with higher overall cleanliness standards.",
  },
  "informasi-petunjuk-arah": {
    judul: "Information and Directional Signage",
    deskripsi:
      "More informative signage and clearer directional signs are needed to make the area easier for visitors to navigate.",
  },
  "pengembangan-potensi-wisata": {
    judul: "Developing Tourism Potential",
    deskripsi:
      "Prices should be adjusted to match existing facilities, alongside developing supporting businesses like eateries that make the most of the surrounding scenery.",
  },
};

export function localizedAspekDitingkatkanList(locale: Locale): AspekNarasi[] {
  if (locale === "id") return aspekDitingkatkanList;
  return aspekDitingkatkanList.map((aspek) => ({ ...aspek, ...aspekDitingkatkanEn[aspek.id] }));
}

const insightParagraphEn: string =
  "Based on a satisfaction survey of 30 visitors, Desa Pelaga scored a Customer Satisfaction Index of 88.4%, in the Very Satisfied category. Visitors gave especially high marks to community friendliness, natural beauty, local-business service, and the quality of local products. A few aspects still need improvement: trash bins, public facilities, and information signage, to make the visitor experience even more comfortable.";

export function localizedInsightParagraph(locale: Locale): string {
  return locale === "id" ? insightParagraph : insightParagraphEn;
}

const periodeSurveiEn = "August 3-5, 2026";

export function localizedPeriodeSurvei(locale: Locale): string {
  return locale === "id" ? periodeSurvei : periodeSurveiEn;
}
