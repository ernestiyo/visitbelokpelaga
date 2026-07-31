import type { AcaraKalender } from "@/data/kalender";
import { kalenderAcaraList } from "@/data/kalender";
import type { Locale } from "@/lib/i18n";

// Event `nama` values are Balinese Hindu ceremony/holy-day names and are
// intentionally left untranslated (proper nouns) — only `deskripsi` is
// translated so English readers still get the explanation.
export const kalenderDeskripsiEn: Record<string, string> = {
  "tumpek-krulut-jan":
    "A holy day dedicated to love, harmony, and the preservation of art and culture. Communities make offerings in gratitude, and in some areas ceremonies are also performed for gamelan and other traditional instruments.",
  "purnama-kepitu":
    "A holy day observed every full moon. Communities pray at family and public temples in gratitude, and to ask for safety, wellbeing, and harmony for the whole of nature.",
  "tumpek-kandang-feb":
    "A holy day honoring and blessing animals as part of God's creation. Communities make offerings to pets and livestock in gratitude, and to pray for the animals' health.",
  "tilem-kesanga":
    "A holy day observed on the new moon of the Balinese Saka calendar. Hindus pray as an act of self-purification and to seek balance of body and spirit.",
  "tumpek-wayang":
    "A holy day connected to the art of wayang (shadow puppetry) and traditional Balinese arts. A purification ceremony is held for the puppets and performance equipment, honoring this cultural heritage.",
  nyepi:
    "The Saka New Year, observed through the four abstinences of Catur Brata Penyepian (no fire/light, no work, no travel, no entertainment). For 24 hours, all of Bali falls completely silent — access to villages and attractions is closed, so plan your visit around this date.",
  "ngembak-geni":
    "Observed the day after Nyepi as a symbol of new beginnings. Communities resume activity and visit family and relatives to strengthen bonds.",
  "saraswati-apr":
    "A holy day honoring Dewi Saraswati, the goddess of knowledge, art, and wisdom. Hindus make offerings to books, lontar manuscripts, and other learning tools.",
  "pagerwesi-apr":
    "A moment to strengthen faith and resolve. Through prayer at temples and family shrines, Hindus ask for protection and spiritual strength.",
  "tumpek-landep-apr":
    "A holy day for purifying metal objects such as keris daggers, vehicles, and work tools — and symbolically, for sharpening the mind and cultivating wisdom.",
  "tumpek-uduh-mei":
    "Also known as Tumpek Pengatag, this day honors plants in gratitude for nature's bounty. Communities make offerings in gardens, rice fields, and yards.",
  galungan:
    "One of the biggest celebrations for Balinese Hindus, symbolizing the victory of Dharma over Adharma. Every home is decorated with a penjor bamboo pole — a great time to see the villages dressed up.",
  "umanis-galungan":
    "Observed the day after Galungan. Communities visit family and relatives and head to recreational spots together.",
  kuningan:
    "The closing day of the Galungan cycle. Hindus pray in honor of their ancestors. A signature offering of yellow rice (nasi kuning) symbolizes prosperity and safety.",
  "purnama-kasa":
    "A holy day observed every full moon. Communities pray at family and public temples in gratitude and to ask for harmony.",
  "tumpek-krulut-agu":
    "A holy day teaching the importance of love, harmony, and preserving art and culture. Hindus make offerings in gratitude.",
  "tumpek-kandang-sep":
    "A holy day honoring all animals as part of God's creation, reflecting the balance between humans and nature through prayer and offerings.",
  "saraswati-okt":
    "Honoring Dewi Saraswati, who symbolizes knowledge, art, and wisdom. Hindus make offerings to books, lontar manuscripts, and other learning tools.",
  "pagerwesi-nov":
    "A holy day for strengthening one's spiritual defenses in life. Hindus pray for steadfast faith, wisdom, and protection.",
  "tumpek-landep-nov":
    "A moment for purifying metal objects, and a reminder to keep sharpening the mind and to use knowledge for good.",
  "tumpek-uduh-des":
    "A holy day dedicated to plants, honoring nature. Communities make offerings in gardens and yards in gratitude for the earth's bounty.",
};

export function localizeAcara(acara: AcaraKalender, locale: Locale): AcaraKalender {
  if (locale === "id") return acara;
  const deskripsi = kalenderDeskripsiEn[acara.id];
  if (!deskripsi) return acara;
  return { ...acara, deskripsi };
}

export function localizedKalenderAcaraList(locale: Locale): AcaraKalender[] {
  return kalenderAcaraList.map((acara) => localizeAcara(acara, locale));
}
