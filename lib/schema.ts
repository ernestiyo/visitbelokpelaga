import type { AcaraKalender } from "@/data/kalender";
import type { Desa } from "@/data/desa";
import type { Destinasi, FaqItem } from "@/data/destinasi";
import type { Hidangan } from "@/data/gastronomi";
import type { Locale } from "./i18n";
import { localizedPath } from "./i18n";
import { SITE_NAME, SITE_URL } from "./metadata";

function inLanguageTag(locale: Locale): string {
  return locale === "en" ? "en-US" : "id-ID";
}

function absoluteUrl(path: string, locale: Locale): string {
  return `${SITE_URL}${localizedPath(path, locale)}`;
}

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
  inLanguage: string;
  address: PostalAddress;
  geo: GeoCoordinates;
  isAccessibleForFree: boolean;
  additionalProperty: PropertyValue;
}

export interface FaqPageSchema {
  "@context": "https://schema.org";
  "@type": "FAQPage";
  inLanguage: string;
  mainEntity: QuestionSchema[];
}

export interface TouristDestinationSchema {
  "@context": "https://schema.org";
  "@type": "TouristDestination";
  name: string;
  description: string;
  url: string;
  inLanguage: string;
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
  inLanguage: string;
  itemListElement: ListItemSchema[];
}

export interface BreadcrumbListSchema {
  "@context": "https://schema.org";
  "@type": "BreadcrumbList";
  itemListElement: Array<{
    "@type": "ListItem";
    position: number;
    name: string;
    item: string;
  }>;
}

export interface EventSchema {
  "@context": "https://schema.org";
  "@type": "Event";
  name: string;
  description: string;
  startDate: string;
  endDate: string;
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode";
  eventStatus: "https://schema.org/EventScheduled";
  inLanguage: string;
  location: {
    "@type": "Place";
    name: string;
    address: PostalAddress;
  };
}

function desaNamaLabel(desa: Destinasi["desa"]): string {
  return desa === "pelaga" ? "Pelaga" : "Belok/Sidan";
}

export function touristAttractionSchema(
  destinasi: Destinasi,
  locale: Locale,
): TouristAttractionSchema {
  return {
    "@context": "https://schema.org",
    "@type": "TouristAttraction",
    name: destinasi.nama,
    description: destinasi.deskripsi,
    url: absoluteUrl(`/destinasi/${destinasi.desa}/${destinasi.slug}`, locale),
    inLanguage: inLanguageTag(locale),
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

export function faqPageSchema(faqs: FaqItem[], locale: Locale): FaqPageSchema {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: inLanguageTag(locale),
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
  attractions: Destinasi[],
  locale: Locale,
): TouristDestinationSchema {
  return {
    "@context": "https://schema.org",
    "@type": "TouristDestination",
    name: desa.nama,
    description: desa.deskripsi,
    url: absoluteUrl(`/desa/${desa.slug}`, locale),
    inLanguage: inLanguageTag(locale),
    address: {
      "@type": "PostalAddress",
      addressLocality: desa.nama,
      addressRegion: "Bali",
      addressCountry: "ID",
    },
    includesAttraction: attractions.map((destinasi) => ({
      "@type": "TouristAttraction",
      name: destinasi.nama,
      url: absoluteUrl(`/destinasi/${destinasi.desa}/${destinasi.slug}`, locale),
    })),
  };
}

export interface OrganizationSchema {
  "@context": "https://schema.org";
  "@type": "Organization";
  name: string;
  url: string;
  logo: string;
  description: string;
  inLanguage: string;
  areaServed: {
    "@type": "AdministrativeArea";
    name: string;
  };
}

// Sinyal entitas untuk Knowledge Panel & GEO (mesin jawab AI mengandalkan
// data entitas terstruktur untuk memutuskan sumber mana yang dikutip).
// sameAs (Instagram/Facebook resmi desa) sengaja belum diisi — tambahkan
// begitu akunnya ada, supaya tidak menaut ke profil yang salah/belum ada.
export function organizationSchema(locale: Locale): OrganizationSchema {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: absoluteUrl("/", locale),
    logo: `${SITE_URL}/images/logo/logo-belokkepelaga.png`,
    description:
      locale === "en"
        ? "Tourism information initiative for Pelaga and Belok/Sidan tourism villages, Kecamatan Petang, Badung Regency, Bali, built as part of UGM's 2026 KKN-PPM community service program."
        : "Inisiatif informasi wisata untuk Desa Wisata Pelaga dan Belok/Sidan, Kecamatan Petang, Kabupaten Badung, Bali, dibuat dalam rangka KKN-PPM UGM 2026.",
    inLanguage: inLanguageTag(locale),
    areaServed: {
      "@type": "AdministrativeArea",
      name: "Kecamatan Petang, Kabupaten Badung, Bali",
    },
  };
}

export function websiteSchema(locale: Locale): WebSiteSchema {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: absoluteUrl("/", locale),
    description:
      locale === "en"
        ? "Explore Pelaga and Belok/Sidan tourism villages in Kecamatan Petang, Badung Regency, Bali."
        : "Jelajahi Desa Wisata Pelaga dan Belok/Sidan di Kecamatan Petang, Kabupaten Badung, Bali.",
    inLanguage: inLanguageTag(locale),
  };
}

// ItemList (bukan Recipe) — data hidangan belum punya recipeIngredient/
// recipeInstructions yang lengkap, jadi ItemList dipakai supaya structured
// data tetap valid tanpa mengklaim eligibility rich-result yang tidak
// didukung datanya.
export function gastronomiItemListSchema(
  hidanganList: Hidangan[],
  locale: Locale,
): GastronomiItemListSchema {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name:
      locale === "en"
        ? "Gastronomy of Pelaga & Belok/Sidan"
        : "Gastronomi Pelaga & Belok/Sidan",
    description:
      locale === "en"
        ? "A list of traditional dishes and snacks from the Pelaga and Belok/Sidan area, Kecamatan Petang, Bali."
        : "Daftar hidangan dan jajanan tradisional khas kawasan Pelaga dan Belok/Sidan, Kecamatan Petang, Bali.",
    inLanguage: inLanguageTag(locale),
    itemListElement: hidanganList.map((hidangan, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: hidangan.nama,
      description: hidangan.deskripsiSingkat,
    })),
  };
}

export function breadcrumbListSchema(
  items: Array<{ name: string; path: string }>,
  locale: Locale,
): BreadcrumbListSchema {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path, locale),
    })),
  };
}

export function eventSchema(acara: AcaraKalender, locale: Locale): EventSchema {
  return {
    "@context": "https://schema.org",
    "@type": "Event",
    name: acara.nama,
    description: acara.deskripsi,
    startDate: acara.tanggal,
    endDate: acara.tanggal,
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
    inLanguage: inLanguageTag(locale),
    location: {
      "@type": "Place",
      name: "Pelaga & Belok/Sidan",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Kecamatan Petang",
        addressRegion: "Bali",
        addressCountry: "ID",
      },
    },
  };
}

export function eventListSchema(acaraList: AcaraKalender[], locale: Locale): EventSchema[] {
  return acaraList.map((acara) => eventSchema(acara, locale));
}

export interface VideoObjectSchema {
  "@context": "https://schema.org";
  "@type": "VideoObject";
  name: string;
  description: string;
  thumbnailUrl: string;
  embedUrl: string;
  contentUrl: string;
  inLanguage: string;
}

// uploadDate/duration sengaja tidak diisi — datanya tidak diketahui dan
// menebaknya berisiko salah lebih dari sekadar dianggap tidak eligible untuk
// rich result video di Google Search.
export function videoObjectSchema(
  video: { youtubeId: string; judul: string; paragraf: string[] },
  locale: Locale,
): VideoObjectSchema {
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: video.judul,
    description: video.paragraf[0] ?? video.judul,
    thumbnailUrl: `https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`,
    embedUrl: `https://www.youtube.com/embed/${video.youtubeId}`,
    contentUrl: `https://www.youtube.com/watch?v=${video.youtubeId}`,
    inLanguage: inLanguageTag(locale),
  };
}

export interface AggregateRatingSchema {
  "@context": "https://schema.org";
  "@type": "TouristAttraction";
  name: string;
  description: string;
  url: string;
  inLanguage: string;
  aggregateRating: {
    "@type": "AggregateRating";
    ratingValue: number;
    bestRating: number;
    worstRating: number;
    reviewCount: number;
  };
}

// ratingValue dari aspek "kepuasan keseluruhan" (bukan skor CSI, yang
// merupakan indeks turunan lintas-aspek) supaya paling sesuai makna
// AggregateRating: rating keseluruhan yang benar-benar diberikan responden.
export function wisataPlusRatingSchema(
  params: { name: string; description: string; ratingValue: number; reviewCount: number },
  locale: Locale,
): AggregateRatingSchema {
  return {
    "@context": "https://schema.org",
    "@type": "TouristAttraction",
    name: params.name,
    description: params.description,
    url: absoluteUrl("/wisata-plus", locale),
    inLanguage: inLanguageTag(locale),
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: params.ratingValue,
      bestRating: 5,
      worstRating: 1,
      reviewCount: params.reviewCount,
    },
  };
}
