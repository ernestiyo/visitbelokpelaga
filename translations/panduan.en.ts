import type {
  AksesOpsi,
  AktivitasLintasDesa,
  AktivitasPoin,
  BarangBawaanKategori,
  Itinerary,
} from "@/data/panduan";
import {
  aksesibilitasList,
  aktivitasList,
  barangBawaanList,
  itineraryList,
  konektivitasParagraf,
  tipsPraktisList,
} from "@/data/panduan";
import type { Locale } from "@/lib/i18n";

// --- Aksesibilitas ---

type AksesTranslation = Partial<Pick<AksesOpsi, "asal" | "durasi" | "rekomendasiTransportasi">>;

export const aksesTranslationsEn: Record<string, AksesTranslation> = {
  "akses-bandara": {
    asal: "I Gusti Ngurah Rai Airport",
    durasi: "2-2.5 hours",
    rekomendasiTransportasi: "Airport taxi, car rental, or a ride-hailing app",
  },
  "akses-terminal": {
    asal: "Ubung Bus Terminal, Denpasar",
    durasi: "1.5-2 hours",
    rekomendasiTransportasi:
      "Bus/public transport to Terminal Petang, then a motorbike taxi (ojek) or rental vehicle",
  },
  "akses-pelabuhan": {
    asal: "Benoa Harbor",
    durasi: "2-2.5 hours",
    rekomendasiTransportasi: "Taxi, car rental, or a ride-hailing app",
  },
};

export function localizedAksesibilitasList(locale: Locale): AksesOpsi[] {
  if (locale === "id") return aksesibilitasList;
  return aksesibilitasList.map((akses) => ({ ...akses, ...aksesTranslationsEn[akses.id] }));
}

// --- Tips Praktis ---

type TipsTranslation = { judul: string; deskripsi: string };

export const tipsTranslationsEn: Record<string, TipsTranslation> = {
  "tips-pakaian": {
    judul: "Pack warm clothing",
    deskripsi:
      "The Belok/Sidan area sits at roughly 1,500 masl, so temperatures can get fairly cold, especially in the morning and at night.",
  },
  "tips-kendaraan": {
    judul: "Make sure your vehicle is in good condition",
    deskripsi:
      "Some roads to the destinations are winding and steep. Drive carefully, especially when it rains or fog rolls in.",
  },
  "tips-izin-foto": {
    judul: "Ask permission before taking photos on private farmland",
    deskripsi:
      "Farms and fields are part of residents' livelihoods. Always ask the landowner's permission before entering or taking photos.",
  },
  "tips-waktu-kunjungan": {
    judul: "Time your visit right",
    deskripsi:
      "Want to see the marigolds in bloom? Check the bloom season with the tourism village managers or relevant contacts before you visit.",
  },
  "tips-alas-kaki": {
    judul: "Wear comfortable footwear",
    deskripsi:
      "Some destinations, especially waterfalls, involve trekking and descending many steps. Make sure your footwear is comfortable and non-slip.",
  },
  "tips-kawasan-suci": {
    judul: "Mind your conduct at sacred sites",
    deskripsi:
      "When visiting Pura Puncak Mangu or other sacred sites, dress modestly and follow local customs to help preserve the sanctity and calm of these places.",
  },
};

export function localizedTipsPraktisList(locale: Locale) {
  if (locale === "id") return tipsPraktisList;
  return tipsPraktisList.map((tips) => ({ ...tips, ...tipsTranslationsEn[tips.id] }));
}

// --- Aktivitas Lintas Desa ---

type AktivitasTranslation = Partial<
  Pick<AktivitasLintasDesa, "judul" | "ringkasan" | "tips">
> & { poin?: AktivitasPoin[] };

export const aktivitasTranslationsEn: Record<string, AktivitasTranslation> = {
  "aktivitas-trekking": {
    judul: "Trekking",
    ringkasan:
      "Pelaga and Belok/Sidan offer trekking trails across a range of difficulty levels, suited to beginners and experienced trekkers alike.",
    poin: [
      {
        label: "Village & farmland trail",
        durasi: "~1-2 hours",
        deskripsi:
          "Follows village roads past coffee, citrus, and asparagus farms — the easiest of the three routes.",
      },
      {
        label: "Nungnung & Tukad Bangkung Waterfalls",
        durasi: "~1.5-2 hours round trip",
        deskripsi: "Hundreds of steps down to the waterfall — suited to those with decent stamina.",
      },
      {
        label: "Mount Catur Summit & Pura Puncak Mangu",
        durasi: "~4-5 hours round trip",
        deskripsi:
          "A climb through tropical rainforest to Bali's highest temple (~2,096 masl), for experienced trekkers.",
      },
    ],
    tips: [
      "Bring enough drinking water",
      "Wear proper trekking shoes",
      "Start in the morning (before 9am) to avoid the fog that usually rolls in by midday",
    ],
  },
  "aktivitas-bersepeda": {
    judul: "Cycling",
    ringkasan:
      "Take in the village atmosphere by cycling along winding roads, past hills, farms, and terraced rice fields.",
    poin: [
      {
        label: "Best time",
        deskripsi: "Morning, around 6-9am, when the air is still cool and traffic is light.",
      },
      {
        label: "Bike rental",
        deskripsi:
          "Some accommodations, like Plaga Eco Village and Plaga Eco Park, offer cycling routes and bike rental for guests.",
      },
    ],
    tips: [
      "The terrain is hilly with fairly steep climbs in places — make sure you're up for it",
      "For a more relaxed ride, choose a route with flatter terrain",
    ],
  },
  "aktivitas-agrowisata": {
    judul: "Agrotourism",
    ringkasan:
      "Pelaga and Belok/Sidan are one of Kabupaten Badung's highland farming hubs, with coffee, citrus, asparagus, and marigold farms around nearly every corner of the villages.",
    poin: [
      {
        label: "Walk or cycle through the farms",
        deskripsi:
          "Take in views of coffee, citrus, and asparagus farms, and chat with farmers at work along the way.",
      },
      {
        label: "Coffee & learning the process",
        deskripsi:
          "Farm and roasting tours at Bali Beans Plantation and Kiadan Coffee Farm, from the field all the way to the cup.",
      },
      {
        label: "Chase the marigold moment",
        deskripsi:
          "Best from 7-9am or 3-5pm, when the soft light is perfect for capturing the orange flower fields.",
      },
    ],
    tips: [],
  },
  "aktivitas-wisata-spiritual": {
    judul: "Spiritual Tourism",
    ringkasan:
      "Pura Puncak Mangu is the main spiritual tourism destination in this area. Sitting atop Mount Catur, it's one of the Kahyangan Jagat temples held sacred by Balinese Hindus, and it also holds traces of history from the Megalithic era in the form of an ancient stone lingga.",
    poin: [],
    tips: [
      "Non-Hindu visitors are still required to wear a sarong/sash, following proper temple dress etiquette",
    ],
  },
};

export function localizedAktivitasList(locale: Locale): AktivitasLintasDesa[] {
  if (locale === "id") return aktivitasList;
  return aktivitasList.map((aktivitas) => ({
    ...aktivitas,
    ...aktivitasTranslationsEn[aktivitas.id],
  }));
}

// --- Itinerary ---

interface ItineraryBlokTranslation {
  label: string;
  stopJudul: string[];
}

interface ItineraryTranslation {
  judul: string;
  subjudul: string;
  durasiLabel: string;
  blok: ItineraryBlokTranslation[];
}

export const itineraryTranslationsEn: Record<string, ItineraryTranslation> = {
  "itinerary-2d1n": {
    judul: "2 Days 1 Night",
    subjudul: "NEWA Tourism: Nature, Education, Wellness, Adventure",
    durasiLabel: "2 Days 1 Night",
    blok: [
      {
        label: "Day 1",
        stopJudul: [
          "Depart from Denpasar/Ubud",
          "Trek to Tukad Bangkung Waterfall",
          "Local lunch at Warung Bu Ketut Ani",
          "Café stop at Bali Beans Plantation",
          "Check in at Bagus Agro Pelaga Resort",
          "Spa at Bagus Agro Pelaga Resort",
        ],
      },
      {
        label: "Day 2",
        stopJudul: [
          "Trek to Pura Puncak Mangu",
          "Local lunch at Pondok Gurami Asparagus Pelaga",
          "Café stop at Kiadan Coffee Farm Bali",
        ],
      },
    ],
  },
  "itinerary-half-day": {
    judul: "Half Day",
    subjudul: "NEWA Tourism: Nature, Education, Wellness, Adventure",
    durasiLabel: "Half Day",
    blok: [
      {
        label: "Morning - Midday",
        stopJudul: [
          "Explore Nungnung Waterfall",
          "Relaxed coffee at Bali Jhon Swing",
          "Try local food at Waroeng Plaga Taste",
        ],
      },
      {
        label: "Midday - Afternoon",
        stopJudul: [
          "Stroll through Marigold Garden",
          "Afternoon coffee at Orane Cafe",
          "Try local food at Warung Makan Dwi Lestari",
        ],
      },
    ],
  },
  "itinerary-rute-sepeda": {
    judul: "Morning Cycling Route",
    subjudul: "From Plaga Eco Village along Tukad Bangkung Bridge",
    durasiLabel: "~2.5 hours",
    blok: [
      {
        label: "Cycling Route",
        stopJudul: [
          "Start at Plaga Eco Village",
          "Tukad Bangkung Bridge",
          "Rest stop at Warung Alam Bali 18",
          "Coffee at Kopi D'Malu",
        ],
      },
    ],
  },
};

export function localizeItinerary(itinerary: Itinerary, locale: Locale): Itinerary {
  if (locale === "id") return itinerary;
  const t = itineraryTranslationsEn[itinerary.id];
  if (!t) return itinerary;
  return {
    ...itinerary,
    judul: t.judul,
    subjudul: t.subjudul,
    durasiLabel: t.durasiLabel,
    blok: itinerary.blok.map((blok, i) => ({
      label: t.blok[i]?.label ?? blok.label,
      stops: blok.stops.map((stop, j) => ({
        ...stop,
        judul: t.blok[i]?.stopJudul[j] ?? stop.judul,
      })),
    })),
  };
}

export function localizedItineraryList(locale: Locale): Itinerary[] {
  return itineraryList.map((itinerary) => localizeItinerary(itinerary, locale));
}

// --- Barang Bawaan ---

type BarangBawaanTranslation = { kategori: string; item: string[] };

export const barangBawaanTranslationsEn: BarangBawaanTranslation[] = [
  {
    kategori: "Clothing",
    item: [
      "A warm jacket or sweater — Belok/Sidan sits at ~1,500 masl and gets fairly cold in the morning and at night",
      "A modest sarong or sash for entering temple grounds",
      "A change of clothes if you plan to get wet at a waterfall pool",
    ],
  },
  {
    kategori: "Trekking Gear",
    item: [
      "Non-slip trekking shoes or sandals",
      "A well-stocked water bottle",
      "A power bank to keep your camera/phone going all day",
    ],
  },
  {
    kategori: "Other Essentials",
    item: [
      "Enough cash on hand, as not every warung and café accepts QRIS payments",
      "A camera or phone with a full battery for the flower fields and waterfalls",
    ],
  },
];

export function localizedBarangBawaanList(locale: Locale): BarangBawaanKategori[] {
  if (locale === "id") return barangBawaanList;
  return barangBawaanTranslationsEn;
}

// --- Konektivitas ---

export const konektivitasParagrafEn: string[] = [
  "Major mobile carriers like Telkomsel, Tri, and XL Axiata already cover most of Pelaga and Belok/Sidan, supporting both calls and internet access. That said, a few hillside settlements still see occasional signal instability.",
  "A number of cafés, places to stay, and public facilities offer Wi-Fi for visitors, including community halls (balai banjar) and some attractions.",
  "There's no official carrier store in the area yet, but phone kiosks like Ayu S Cellular (Pelaga) and ABS Cellular (Belok/Sidan) sell SIM cards, top-ups, and data packages.",
];

export function localizedKonektivitasParagraf(locale: Locale): string[] {
  return locale === "en" ? konektivitasParagrafEn : konektivitasParagraf;
}
