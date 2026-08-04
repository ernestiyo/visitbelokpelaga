import type {
  JejakSuci,
  KearifanLokalBagian,
  ProgramMendatang,
  StatusMusimJeruk,
  VideoEtnografi,
} from "@/data/budaya";
import {
  catatanMetodeKalenderMusim,
  jejakSuciIntro,
  jejakSuciList,
  jejakSuciPenutup,
  kearifanLokalBagianList,
  kearifanLokalIntro,
  kearifanLokalNarasumber,
  kearifanLokalPenutup,
  programMendatangList,
  statusMusimDeskripsi,
  titikTemuDuaPetani,
  videoEtnografi,
} from "@/data/budaya";
import type { Locale } from "@/lib/i18n";

// EN copy below is machine-translated pending native-speaker review (same
// status as the rest of the site's EN content) — see project memory.

// --- Jejak Suci ---

const jejakSuciIntroEn: string[] = [
  "In Desa Pelaga, sacredness doesn't live in a single place. It spreads out — from a mountain peak reachable only by a breathless climb, down to a valley where water has flowed from a rock crevice since before anyone can remember, to the base of a waterfall that now greets tourist cameras more often than prayer.",
  "This unit's culture research team traced all four points, not as outside observers but as people who stopped by, asked questions, and listened — ancient mythology sitting alongside entrance tickets, a Megalithic-era lingga sharing space with pre-wedding photoshoots, ancestral beliefs still upheld generation after generation even as the world around them changes fast.",
];

const jejakSuciEn: Record<string, Pick<JejakSuci, "nama" | "judul" | "paragraf">> = {
  "pura-pucak-mangu": {
    nama: "Pura Pucak Mangu",
    judul: "Where Defeat Became a Turning Point",
    paragraf: [
      "Reaching this temple means climbing tropical forest at the peak of Mount Catur (2,096 masl) across four checkpoints, the last two demanding extra care. Its name rarely appears on general maps of Bali, but it's recorded in the Lontar Babad Mengwi as the place where the ancestor of the King of Mengwi, I Gusti Agung Putu, meditated after being defeated in battle and taken captive — from that point he rose again, gaining the spiritual power that became the foundation of the Kingdom of Mengwi.",
      "But its history runs far older than that royal tale: a large lingga stone from the Megalithic era was found in the temple's main courtyard, long before Hindu influence reached Bali — a pre-Hindu site later folded into Hindu-Balinese narrative rather than erased. Today Pura Pucak Mangu holds status as one of the Sad Kahyangan Jagat (Bali's six pillar temples) as well as the Catur Loka Pala, and is increasingly drawing trekkers.",
    ],
  },
  "pura-luhur-pucak-gegelang": {
    nama: "Pura Luhur Pucak Gegelang",
    judul: "A Curse That Became a Village's Name",
    paragraf: [
      "According to a text passed among locals, Bhatara Ciwa once intended to create a mountain at this spot, before the intention was called off by Bhatara Guru. From that cancellation came the name “Nungnung” — Old Javanese for “cancelled” — along with an order to build a temple honoring Wisnu and Brahma on the same site.",
      "Like Pucak Mangu, this temple is also believed to be a Megalithic-era site and holds Kahyangan Jagat status, tended by four traditional villages at once. In April 2023, a Karya Ngenteg Linggih and Mapadudusan Agung ritual series that had lapsed for roughly 50 years was finally revived, led by three high priests from three different griya.",
    ],
  },
  "pura-penataran-agung-bukian": {
    nama: "Pura Penataran Agung Bukian",
    judul: "Water Older Than Its Own Temple",
    paragraf: [
      "In a valley about 25 km from central Mangupura, this complex unites Pura Penataran Agung as the main temple with Petirtaan Ciwa Gangga to its east. Locals believe the spring there flowed before the temple was ever built — said to have been shaped by the claws of Kebo Iwo, the legendary figure from Bedahulu, now flowing through eleven separate water points.",
      "One taboo here is one nobody dares break: elderly parents and wives are forbidden from entering the bathing area, only unmarried young men and offering-makers are allowed in. The temple's own caretaker fell seriously ill for eight months before being “called” to take over his father's duties there. Today the site is also open as a melukat (self-purification) spot for anyone, including non-Hindus, in the area outside the sacred grounds.",
    ],
  },
  "air-terjun-nungnung": {
    nama: "Air Terjun Nungnung",
    judul: "Where the Sacred Meets the Crowd",
    paragraf: [
      "Unlike the previous three sites, Nungnung Waterfall is now far noisier with visitors than with mantras. Reaching its base means descending 480 steps — 10-15 minutes for foreign tourists, 15-20 for local ones — and in the morning the falls often throw a small rainbow, a detail no brochure records but that locals still pass on by word of mouth.",
      "A place that once had its own temple and odalan ceremony now has its spiritual function almost entirely replaced by recreation — dominated by foreign visitors, especially from Spain and Russia. Behind that lies local economic tension: ticket prices that haven't risen mean tour guides get no cut, something the ticket staff say has driven visitor numbers down.",
    ],
  },
};

export function localizedJejakSuciIntro(locale: Locale): string[] {
  return locale === "id" ? jejakSuciIntro : jejakSuciIntroEn;
}

export function localizedJejakSuciList(locale: Locale): JejakSuci[] {
  if (locale === "id") return jejakSuciList;
  return jejakSuciList.map((situs) => ({ ...situs, ...jejakSuciEn[situs.id] }));
}

const jejakSuciPenutupEn =
  "The sacred and the worldly in Pelaga are never truly separate. At Pucak Mangu, a Megalithic lingga shares its mountaintop with hikers. At Pucak Gegelang, a grand ritual dormant for half a century has been revived. At Bukian, old taboos over who may touch the sacred spring are still strictly upheld. At Nungnung, spiritual function has almost entirely given way to recreation. Pelaga is a village constantly negotiating with its own time — guarding what needs guarding, opening up what needs opening.";

export function localizedJejakSuciPenutup(locale: Locale): string {
  return locale === "id" ? jejakSuciPenutup : jejakSuciPenutupEn;
}

// --- Video Etnografi ---

const videoEtnografiEn: VideoEtnografi = {
  ...videoEtnografi,
  judul: "The Breath of Balinese Tradition",
  paragraf: [
    "This ethnographic video captures the richness of Balinese culture through the Tilem and Purnama ceremonies in Desa Adat Bukian. Both ceremonies are an essential part of Balinese Hindu spiritual life, reflecting the harmony between people, nature, and the divine (Tri Hita Karana).",
    "Through visual documentation and interviews with local residents, the video shows the meaning, process, and values held within each part of the ceremony — not just as tradition, but as a cultural identity that continues to be preserved and passed down from generation to generation.",
  ],
};

export function localizedVideoEtnografi(locale: Locale): VideoEtnografi {
  return locale === "id" ? videoEtnografi : videoEtnografiEn;
}

// --- Kearifan Lokal Petani Jeruk ---

const kearifanLokalIntroEn: string[] = [
  "Citrus orchards in Pelaga might look like nothing more than a stretch of green on a hillside. But to the farmers who walk down to them every day, the trees “speak” — through leaves that change color, fruit that suddenly drops, or bark that starts to rot.",
  "Over several weeks, this unit's culture research team walked through citrus orchards in Pelaga and talked with farmers to document something rarely written down: knowledge they gathered themselves, passed down over generations, not learned from books or government extension programs.",
];

const kearifanLokalBagianEn: Record<string, Pick<KearifanLokalBagian, "judul" | "paragraf" | "sorotan">> = {
  "ketika-jeruk-sakit": {
    judul: "When the Citrus Trees Get “Sick”",
    paragraf: [
      "For farmers, citrus disease isn't a medical concept — it's something recognized through visible change. Pak Kadus Wayan Debot has his own term for unhealthy leaves: yellow, but an “uneven” yellow, still mixed with patches of green. There's also a pest locals call “pipi”, which is actually a leaf beetle.",
      "Vocabulary like this matters because it comes from years of watching the same orchard. Diagnosis starts with whichever part of the plant shows symptoms first — usually the leaves or flowers — before it spreads elsewhere. The enemy both farmers named most often, unprompted, was the fruit fly.",
    ],
    sorotan:
      "“Pipi” — the local term for a leaf beetle, one piece of vocabulary born from years of watching the same orchard.",
  },
  "satu-hama-dua-cerita": {
    judul: "One Pest, Two Stories",
    paragraf: [
      "Asked when fruit flies arrive, Pak Kadus and Pak Gunaba don't fully agree. Pak Kadus believes they show up just before the dry season, roughly March through August, coinciding with flowering — and in his view, weather doesn't matter much. Pak Gunaba instead ties their arrival to the rainy season, when flowers start to drop and young fruit forms, about the size of a marble.",
      "The disagreement doesn't mean either of them is wrong. This is exactly where local knowledge shows its true face: it isn't uniform, it's built from observing each individual orchard, and it keeps adjusting season to season. What's consistent between them is one pattern — risk rises around flowering through young-fruit formation, and whoever experiences it first links it to whatever weather is happening at the time.",
    ],
    sorotan:
      "Local knowledge isn't uniform — it's built from observing each individual orchard, not one rule that applies the same way to every farmer.",
  },
  "obat-pabrikan-racikan-sendiri": {
    judul: "Between Store-Bought Pesticide and Homemade Mixes",
    paragraf: [
      "When a plant falls sick, not every farmer has the same access to treatment. Pak Kadus sprays a product called Risotin, though he admits the pest disappears only to return within three days. Pak Gunaba says he rarely uses pesticide because it's expensive — when he has no choice, he mixes up to three different bottles himself, a practice locals call “ngoplos”, though he can't quite recall where he learned it.",
      "Treatment isn't cheap either. Spraying 500 trees in one go can cost around Rp500,000, and it needs to happen regularly — twice a week in the dry season, dropping to once a month once the rains arrive. Beyond chemicals, there's also an older practice: rotten fruit is simply left where it falls, becoming natural fertilizer for the orchard soil.",
    ],
  },
  "panen-bertemu-pasar": {
    judul: "When Harvest Meets Market",
    paragraf: [
      "Many decisions that look like “plant health” decisions are really economic ones. Pak Kadus says citrus is often picked early, before it can drop or rot, because middlemen from Pelaga and neighboring villages are already waiting. Pak Gunaba adds that prices can rise if harvest is held back a little longer — but the longer farmers wait, the greater the risk of pests damaging the fruit first.",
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
  "siaga-tinggi": "The one month both farmers flagged as risky — check orchards more often.",
  waspada: "Flagged as risky by one of the two farmers — monitor flowers and young fruit regularly.",
  "musim-panen": "Focus on protecting ripe fruit from damage, while staying alert for pests.",
};

export function localizedStatusMusimDeskripsi(locale: Locale): Record<StatusMusimJeruk, string> {
  return locale === "id" ? statusMusimDeskripsi : statusMusimDeskripsiEn;
}

const catatanMetodeKalenderMusimEn: string[] = [
  "Pak Kadus says fruit flies arrive just before the dry season (March–August, during flowering) and don't appear in the rainy season. Pak Gunaba instead ties them to the rainy season, when flowers drop and young fruit starts forming, with harvest in August–October.",
  "This calendar shows both versions as they were told — the disagreement itself is a meaningful finding: local knowledge is shaped by observing each individual orchard, not a single rule that applies the same way to every farmer.",
];

export function localizedCatatanMetodeKalenderMusim(locale: Locale): string[] {
  return locale === "id" ? catatanMetodeKalenderMusim : catatanMetodeKalenderMusimEn;
}

const titikTemuDuaPetaniEn =
  "March is the one month both Pak Kadus and Pak Gunaba flagged as risky — check leaves and flowers more often this month.";

export function localizedTitikTemuDuaPetani(locale: Locale): string {
  return locale === "id" ? titikTemuDuaPetani : titikTemuDuaPetaniEn;
}

// --- Segera Hadir ---

const programMendatangEn: Record<string, Pick<ProgramMendatang, "judul" | "deskripsi">> = {
  "sidan-scrolling": {
    judul: "Oral Tradition & Sidan-Scrolling",
    deskripsi:
      "An inventory of Belok/Sidan's oral traditions and folklore, alongside “Sidan-Scrolling”, a documentary series on everyday village life.",
  },
};

export function localizedProgramMendatangList(locale: Locale): ProgramMendatang[] {
  if (locale === "id") return programMendatangList;
  return programMendatangList.map((program) => ({
    ...program,
    ...programMendatangEn[program.id],
  }));
}
