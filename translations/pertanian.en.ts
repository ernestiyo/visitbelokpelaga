import type { KearifanLokalBagian, PrinsipPHT, StatusMusimJeruk, TanamanProteksi } from "@/data/pertanian";
import {
  catatanMetodeKalenderMusim,
  kearifanLokalBagianList,
  kearifanLokalIntro,
  kearifanLokalNarasumber,
  kearifanLokalPenutup,
  prinsipPHTList,
  statusMusimDeskripsi,
  tanamanProteksiList,
  titikTemuDuaPetani,
} from "@/data/pertanian";
import type { Locale } from "@/lib/i18n";

// EN copy below is machine-translated pending native-speaker review (same
// status as the rest of the site's EN content), see project memory.

// --- Kearifan Lokal Petani Jeruk ---

const kearifanLokalIntroEn: string[] = [
  "Citrus orchards in Pelaga might look like nothing more than a stretch of green on a hillside. But to the farmers who walk down to them every day, the trees “speak”: through leaves that change color, fruit that suddenly drops, or bark that starts to rot.",
  "Over several weeks, this unit's research team walked through citrus orchards in Pelaga and talked with farmers to document something rarely written down: knowledge they gathered themselves, passed down over generations, not learned from books or government extension programs.",
];

const kearifanLokalBagianEn: Record<string, Pick<KearifanLokalBagian, "judul" | "paragraf" | "sorotan">> = {
  "ketika-jeruk-sakit": {
    judul: "When the Citrus Trees Get “Sick”",
    paragraf: [
      "For farmers, citrus disease isn't a medical concept: it's something recognized through visible change. Pak Kadus Wayan Debot has his own term for unhealthy leaves: yellow, but an “uneven” yellow, still mixed with patches of green. There's also a pest locals call “pipi”, which is actually a leaf beetle.",
      "Vocabulary like this matters because it comes from years of watching the same orchard. Diagnosis starts with whichever part of the plant shows symptoms first (usually the leaves or flowers) before it spreads elsewhere. The enemy both farmers named most often, unprompted, was the fruit fly.",
    ],
    sorotan:
      "“Pipi”, the local term for a leaf beetle, one piece of vocabulary born from years of watching the same orchard.",
  },
  "satu-hama-dua-cerita": {
    judul: "One Pest, Two Stories",
    paragraf: [
      "Asked when fruit flies arrive, Pak Kadus and Pak Gunaba don't fully agree. Pak Kadus believes they show up just before the dry season, roughly March through August, coinciding with flowering, and in his view, weather doesn't matter much. Pak Gunaba instead ties their arrival to the rainy season, when flowers start to drop and young fruit forms, about the size of a marble.",
      "The disagreement doesn't mean either of them is wrong. This is exactly where local knowledge shows its true face: it isn't uniform, it's built from observing each individual orchard, and it keeps adjusting season to season. What's consistent between them is one pattern: risk rises around flowering through young-fruit formation, and whoever experiences it first links it to whatever weather is happening at the time.",
    ],
    sorotan:
      "Local knowledge isn't uniform: it's built from observing each individual orchard, not one rule that applies the same way to every farmer.",
  },
  "obat-pabrikan-racikan-sendiri": {
    judul: "Between Store-Bought Pesticide and Homemade Mixes",
    paragraf: [
      "When a plant falls sick, not every farmer has the same access to treatment. Pak Kadus sprays a product called Risotin, though he admits the pest disappears only to return within three days. Pak Gunaba says he rarely uses pesticide because it's expensive: when he has no choice, he mixes up to three different bottles himself, a practice locals call “ngoplos”, though he can't quite recall where he learned it.",
      "Treatment isn't cheap either. Spraying 500 trees in one go can cost around Rp500,000, and it needs to happen regularly: twice a week in the dry season, dropping to once a month once the rains arrive. Beyond chemicals, there's also an older practice: rotten fruit is simply left where it falls, becoming natural fertilizer for the orchard soil.",
    ],
  },
  "panen-bertemu-pasar": {
    judul: "When Harvest Meets Market",
    paragraf: [
      "Many decisions that look like “plant health” decisions are really economic ones. Pak Kadus says citrus is often picked early, before it can drop or rot, because middlemen from Pelaga and neighboring villages are already waiting. Pak Gunaba adds that prices can rise if harvest is held back a little longer, but the longer farmers wait, the greater the risk of pests damaging the fruit first.",
      "Ironically, citrus prices often crash right when the main harvest arrives. When supply is abundant, selling prices drop. For farmers, this is a challenge just as real as disease itself.",
    ],
  },
};

export function localizedKearifanLokalIntro(locale: Locale): string[] {
  return locale === "id" ? kearifanLokalIntro : kearifanLokalIntroEn;
}

export function localizedKearifanLokalBagianList(locale: Locale): KearifanLokalBagian[] {
  if (locale === "id") return kearifanLokalBagianList;
  return kearifanLokalBagianList.map((bagian) => ({
    ...bagian,
    ...kearifanLokalBagianEn[bagian.id],
  }));
}

const kearifanLokalPenutupEn =
  "One thing becomes clear from these conversations: the knowledge Pelaga's citrus farmers carry isn't static. It keeps adjusting to shifting weather, rising pesticide prices, and an unpredictable market. Documenting this knowledge is their way of tending to the village's collective memory of how to survive alongside the plants they care for.";

export function localizedKearifanLokalPenutup(locale: Locale): string {
  return locale === "id" ? kearifanLokalPenutup : kearifanLokalPenutupEn;
}

const kearifanLokalNarasumberEn: string[] = [
  "I Wayan Debot, Head of Bukian Hamlet",
  "Gunaba, citrus farmer in Pelaga",
];

export function localizedKearifanLokalNarasumber(locale: Locale): string[] {
  return locale === "id" ? kearifanLokalNarasumber : kearifanLokalNarasumberEn;
}

// --- Kalender Musim ---

const statusMusimDeskripsiEn: Record<StatusMusimJeruk, string> = {
  "siaga-tinggi": "The one month both farmers flagged as risky: check orchards more often.",
  waspada: "Flagged as risky by one of the two farmers: monitor flowers and young fruit regularly.",
  "musim-panen": "Focus on protecting ripe fruit from damage, while staying alert for pests.",
};

export function localizedStatusMusimDeskripsi(locale: Locale): Record<StatusMusimJeruk, string> {
  return locale === "id" ? statusMusimDeskripsi : statusMusimDeskripsiEn;
}

const catatanMetodeKalenderMusimEn: string[] = [
  "Pak Kadus says fruit flies arrive just before the dry season (March–August, during flowering) and don't appear in the rainy season. Pak Gunaba instead ties them to the rainy season, when flowers drop and young fruit starts forming, with harvest in August–October.",
  "This calendar shows both versions as they were told, the disagreement itself is a meaningful finding: local knowledge is shaped by observing each individual orchard, not a single rule that applies the same way to every farmer.",
];

export function localizedCatatanMetodeKalenderMusim(locale: Locale): string[] {
  return locale === "id" ? catatanMetodeKalenderMusim : catatanMetodeKalenderMusimEn;
}

const titikTemuDuaPetaniEn =
  "March is the one month both Pak Kadus and Pak Gunaba flagged as risky: check leaves and flowers more often this month.";

export function localizedTitikTemuDuaPetani(locale: Locale): string {
  return locale === "id" ? titikTemuDuaPetani : titikTemuDuaPetaniEn;
}

// --- Pengetahuan & Praktik Kebun ---

const tanamanProteksiNamaEn: Record<string, string> = {
  jeruk: "Citrus",
  durian: "Durian",
  asparagus: "Asparagus",
  kopi: "Coffee",
};

export function localizedTanamanProteksiList(locale: Locale): TanamanProteksi[] {
  if (locale === "id") return tanamanProteksiList;
  return tanamanProteksiList.map((tanaman) => ({
    ...tanaman,
    nama: tanamanProteksiNamaEn[tanaman.id] ?? tanaman.nama,
  }));
}

const prinsipPHTEn: Record<string, Pick<PrinsipPHT, "judul" | "deskripsi">> = {
  "bibit-sehat": {
    judul: "Healthy Seedlings",
    deskripsi: "Use certified, disease-free seedlings.",
  },
  "sanitasi-kebun": {
    judul: "Orchard Sanitation",
    deskripsi: "Clear away plant debris and diseased parts.",
  },
  "drainase-baik": {
    judul: "Good Drainage",
    deskripsi: "Avoid standing water around the root zone.",
  },
  "pemantauan-rutin": {
    judul: "Regular Monitoring",
    deskripsi: "Inspect regularly for early symptoms.",
  },
  "varietas-tahan": {
    judul: "Resistant Varieties",
    deskripsi: "Choose varieties resistant to disease.",
  },
  "kendali-tepat": {
    judul: "Targeted Control",
    deskripsi: "Combine biological and chemical control as recommended.",
  },
};

export function localizedPrinsipPHTList(locale: Locale): PrinsipPHT[] {
  if (locale === "id") return prinsipPHTList;
  return prinsipPHTList.map((prinsip) => ({ ...prinsip, ...prinsipPHTEn[prinsip.id] }));
}
