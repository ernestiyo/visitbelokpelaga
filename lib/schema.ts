import type { Desa } from "@/data/desa";
import { destinasiList } from "@/data/destinasi";
import type { Destinasi, FaqItem } from "@/data/destinasi";
import type { Hidangan } from "@/data/gastronomi";
import { SITE_NAME, SITE_URL } from "./metadata";

interface GeoCoordinates {
  "@type": "GeoCoordinates";
  latitude: number;
  longitude: number;
}

interface PostalAddress {
  "@type": "PostalAddress";
  addressLocality: string;
  addressRegion: string;
  addressCountry: string;
}

interface PropertyValue {
  "@type": "PropertyValue";
  name: string;
  value: string;
}

interface QuestionSchema {
  "@type": "Question";
  name: string;
  acceptedAnswer: {
    "@type": "Answer";
    text: string;
  };
}

interface AttractionRef {
  "@type": "TouristAttraction";
  name: string;
  url: string;
}

export interface TouristAttractionSchema {
  "@context": "https://schema.org";
  "@type": "TouristAttraction";
  name: string;
  description: string;
  url: string;
  address: PostalAddress;
  geo: GeoCoordinates;
  isAccessibleForFree: boolean;
  additionalProperty: PropertyValue;
}

export interface FaqPageSchema {
  "@context": "https://schema.org";
  "@type": "FAQPage";
  mainEntity: QuestionSchema[];
}

export interface TouristDestinationSchema {
  "@context": "https://schema.org";
  "@type": "TouristDestination";
  name: string;
  description: string;
  url: string;
  address: PostalAddress;
  includesAttraction: AttractionRef[];
}

export interface WebSiteSchema {
  "@context": "https://schema.org";
  "@type": "WebSite";
  name: string;
  url: string;
  description: string;
  inLanguage: string;
}

interface ListItemSchema {
  "@type": "ListItem";
  position: number;
  name: string;
  description: string;
}

export interface GastronomiItemListSchema {
  "@context": "https://schema.org";
  "@type": "ItemList";
  name: string;
  description: string;
  itemListElement: ListItemSchema[];
}

function desaNamaLabel(desa: Destinasi["desa"]): string {
  return desa === "pelaga" ? "Pelaga" : "Belok/Sidan";
}

export function touristAttractionSchema(
  destinasi: Destinasi,
): TouristAttractionSchema {
  return {
    "@context": "https://schema.org",
    "@type": "TouristAttraction",
    name: destinasi.nama,
    description: destinasi.deskripsi,
    url: `${SITE_URL}/destinasi/${destinasi.desa}/${destinasi.slug}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: `Desa ${desaNamaLabel(destinasi.desa)}, Kecamatan Petang`,
      addressRegion: "Bali",
      addressCountry: "ID",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: destinasi.koordinat.lat,
      longitude: destinasi.koordinat.lng,
    },
    isAccessibleForFree: destinasi.hargaTiket === null,
    additionalProperty: {
      "@type": "PropertyValue",
      name: "Kategori",
      value: destinasi.kategori,
    },
  };
}

export function faqPageSchema(faqs: FaqItem[]): FaqPageSchema {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.pertanyaan,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.jawaban,
      },
    })),
  };
}

export function touristDestinationSchema(
  desa: Desa,
): TouristDestinationSchema {
  const attractions = destinasiList.filter((d) => d.desa === desa.slug);

  return {
    "@context": "https://schema.org",
    "@type": "TouristDestination",
    name: desa.nama,
    description: desa.deskripsi,
    url: `${SITE_URL}/desa/${desa.slug}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: desa.nama,
      addressRegion: "Bali",
      addressCountry: "ID",
    },
    includesAttraction: attractions.map((destinasi) => ({
      "@type": "TouristAttraction",
      name: destinasi.nama,
      url: `${SITE_URL}/destinasi/${destinasi.desa}/${destinasi.slug}`,
    })),
  };
}

export function websiteSchema(): WebSiteSchema {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    description:
      "Jelajahi Desa Wisata Pelaga dan Belok/Sidan di Kecamatan Petang, Kabupaten Badung, Bali.",
    inLanguage: "id-ID",
  };
}

// ItemList (bukan Recipe) — data hidangan belum punya recipeIngredient/
// recipeInstructions yang lengkap, jadi ItemList dipakai supaya structured
// data tetap valid tanpa mengklaim eligibility rich-result yang tidak
// didukung datanya.
export function gastronomiItemListSchema(
  hidanganList: Hidangan[],
): GastronomiItemListSchema {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Gastronomi Pelaga & Belok/Sidan",
    description:
      "Daftar hidangan dan jajanan tradisional khas kawasan Pelaga dan Belok/Sidan, Kecamatan Petang, Bali.",
    itemListElement: hidanganList.map((hidangan, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: hidangan.nama,
      description: hidangan.deskripsiSingkat,
    })),
  };
}
