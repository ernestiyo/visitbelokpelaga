import type { Dictionary } from "./id";

// English mirror of dictionaries/id.ts. `satisfies Dictionary` makes
// TypeScript strict-check that every key and function signature here
// matches the Indonesian source exactly, so a missing translation is a
// build-time error rather than a silent blank string.
export const en = {
  common: {
    bacaSelengkapnya: "Read More →",
    lihatDetail: "View Details →",
    ruteKeLokasi: "Directions",
    ctaBukaPetaKawasan: "Open Area Map",
    ctaJelajahiDestinasi: "Explore Destinations",
    breadcrumbDestinasi: "Destinations",
    desaLabel: {
      pelaga: "Pelaga",
      "belok-sidan": "Belok/Sidan",
    } as Record<string, string>,
  },

  nav: {
    items: [
      { label: "Destinations", href: "/destinasi" },
      { label: "Culture", href: "/budaya" },
      { label: "Gastronomy", href: "/gastronomi" },
      { label: "Guide", href: "/panduan" },
      { label: "Map", href: "/peta" },
    ],
    ariaBeranda: "Home — Visit Belok Pelaga",
    ariaBukaMenu: "Open menu",
    ariaTutupMenu: "Close menu",
    ariaSwitchLocale: (label: string) => `Switch language to ${label}`,
  },

  footer: {
    jelajahi: "Explore",
    duaDesa: "Two Villages",
    quote:
      "Every bend in the road to Petang holds its own story. Here's some of what you'll find in Pelaga and Belok/Sidan.",
    lainnyaLabel: "More",
    tentangLabel: "About KKN-PPM UGM 2026",
    pertanianLabel: "Agriculture & Agrotourism",
    wisataPlusLabel: "WISATA+",
    dibuatDalamRangka: "Built for",
    kknLabel: "KKN-PPM UGM 2026",
    addressLine: "Pelaga Village & Belok/Sidan Village, Petang District, Badung Regency, Bali",
    mdplSuffix: "masl",
  },

  home: {
    eyebrow: "Petang District · Badung Regency · Bali",
    h1Line1: "Two Villages,",
    h1Line2: "One Journey,",
    h1Line3: "The Highlands",
    paragraph: (pelagaNama: string, pelagaKomoditas: string, pelagaMdpl: number, belokSidanNama: string, belokSidanMdpl: number) =>
      `From ${pelagaNama}'s ${pelagaKomoditas} farms at ${pelagaMdpl} masl, across Tukad Bangkung Bridge, to ${belokSidanNama}'s marigold fields at ${belokSidanMdpl} masl — one still-undiscovered highland corridor in Badung.`,
    ctaJelajahi: "Explore Destinations",
    ctaPeta: "View Map",
    statsCorridorLabel: "Highland Corridor",
    statsHeadline: (pelagaNama: string, belokSidanNama: string) =>
      `${pelagaNama} is the gateway, ${belokSidanNama} is the summit. One winding road up from the farms to the flower fields. A single day is enough to explore both.`,
    statSuffixMdpl: "masl",
    statSuffixKmDariDenpasar: "km from Denpasar",
    statLabelKetinggian: (nama: string) => `${nama} Elevation`,
    statSuffixDesaWisata: "Tourism Villages",
    statLabelKecamatanPetang: "Petang District",
    featuredHeading: "Most Worth Stopping For",
    duaWajahHeading: "Two Faces of the Highlands",
    ketinggianLabel: "Elevation",
    dariUbudLabel: "From Ubud",
    jelajahiDesa: (nama: string) => `Explore ${nama} →`,
    ctaHeading: "This Corridor Is Waiting to Be Explored",
    ctaParagraph: (count: number, pelagaNama: string, belokSidanNama: string, belokSidanMdpl: number) =>
      `Discover ${count} destinations across ${pelagaNama} and ${belokSidanNama}: from hidden waterfalls to flower fields at ${belokSidanMdpl} masl.`,
    ctaButton: "Explore All Destinations",
  },

  destinasiIndex: {
    eyebrow: "Destinations",
    h1: "From Waterfalls to Flower Fields",
    intro:
      "Destinations are spread across two highland villages in Kecamatan Petang — from hidden waterfalls and Bali's highest temple, to coffee farms and sweeping marigold fields.",
    jelajahiDesa: (nama: string) => `Explore ${nama}`,
    lihatSemuaDestinasi: (nama: string) => `See All ${nama} Destinations →`,
    lihatDestinasiLainnya: (nama: string) => `See More Destinations in ${nama}`,
    ctaHeading: "Plan Your Route on the Map",
    ctaParagraph:
      "See every destination, dining spot, and place to stay laid out on one map of the Pelaga and Belok/Sidan area.",
  },

  destinasiDesaIndex: {
    h1: (nama: string) => `${nama} Tourist Destinations`,
    lihatProfilDesa: (nama: string) => `See ${nama} Village Profile →`,
    palingLayakDisinggahi: "Most Worth a Visit",
    destinasiKategori: (kategori: string) => `${kategori} Destinations`,
    lanjutkanKe: (nama: string) => `Continue to ${nama}`,
  },

  destinasiDetail: {
    labelJamBuka: "Opening Hours",
    labelTiketMasuk: "Entry Fee",
    labelDesa: "Village",
    kenapaKesiniLabel: "Why Visit",
    headingHighlight: (nama: string) => `What Makes ${nama} Worth Visiting`,
    tipsBerkunjungLabel: "Visiting Tips",
    tipsKosong:
      "No specific tips for this destination yet. Check current conditions with locals or site staff before heading out.",
    lokasiLabel: "Location",
    lokasiDeskripsi: (nama: string, desaNama: string) =>
      `${nama} is located in ${desaNama} Village, Petang District, Badung Regency, Bali.`,
    ruteButton: "Open Route in Google Maps",
    petaButton: "View Area Map",
    tanyaJawabLabel: "Q&A",
    pertanyaanUmum: "Frequently Asked Questions",
    selengkapnyaLabel: "More",
    destinasiLainDi: (desaNama: string) => `Other Destinations in ${desaNama}`,
    profilDesaLink: (desaNama: string) => `${desaNama} Village Profile →`,
    satuSatunya: "This is currently the only recorded destination for this village.",
    lihatSemuaDestinasi: (desaNama: string) => `See All ${desaNama} Destinations`,
  },

  desaProfile: {
    eyebrow: "Petang District · Badung Regency · Bali",
    ceritaLabel: "Story",
    statSuffixMdpl: "masl",
    statSuffixKmDariDenpasar: "km from Denpasar",
    statSuffixKmDariUbud: "km from Ubud",
    statLabelJarakTempuh: "Distance",
    statSuffixDestinasiWisata: "Tourist Destinations",
    destinasiUnggulanLabel: "Featured Destinations",
    yangWajibDisinggahi: (nama: string) => `Must-Visit Spots in ${nama}`,
    selengkapnyaLabel: "More",
    destinasiLainnya: (nama: string) => `More Destinations in ${nama}`,
    kulinerMenginapLabel: "Food & Stays",
    setelahMenjelajah: "After Exploring, Where To?",
    restoCafeWarung: (n: number) => `${n} Restaurants, Cafés & Warungs`,
    cariKuliner: "Find local dishes in Gastronomy →",
    tempatMenginap: (n: number) => `${n} Places to Stay`,
    mulaiHarga: (harga: string) => `from ${harga}`,
    lanjutkanKe: (nama: string) => `Continue to ${nama}`,
  },

  gastronomi: {
    eyebrow: "Gastronomy",
    h1: "Flavors from the Highland Kitchen",
    intro: (count: number) =>
      `${count} traditional dishes and snacks from Pelaga and Belok/Sidan: from base genep-spiced chicken and fish at local warungs, to sweet market snacks still sold every morning.`,
    hidanganUtamaLabel: "Main Dishes",
    hidanganUtamaHeading: "Signature Main Dishes of Petang",
    jajananLabel: "Traditional Snacks",
    jajananHeading: "Sweet Treats from the Morning Market",
    ditemukanDi: "Found at",
    ctaHeading: "Find the Warungs & Stalls on the Map",
    ctaParagraph:
      "Most of these dishes are served at local warungs and eateries. Find them directly on the map of the Pelaga and Belok/Sidan area.",
  },

  panduan: {
    ruteMenujuKesini: "Route to Get Here",
    ruteMenujuKesiniCaption: "Three routes, one destination — full details below.",
    sampaiTujuanNama: "Pelaga & Belok/Sidan",
    sampaiTujuanLabel: "You've Arrived",
    eyebrow: "Guide",
    h1: "Plan Your Trip",
    intro:
      "How to get to Pelaga and Belok/Sidan, the range of activities you can do, field tips, and ready-made itineraries — so your trip to highland Petang is easier to plan.",
    aksesibilitasLabel: "Getting There",
    aksesibilitasHeading: "How to Get Here",
    aksesibilitasIntro:
      "Desa Pelaga and Belok/Sidan are connected by a network of regency and provincial roads, reachable by private or tourism vehicle from three main entry points in Bali.",
    ragamPengalamanLabel: "Things to Do",
    aktivitasHeading: "Activities Across Both Villages",
    aktivitasIntro:
      "Four ways to explore that string several destinations together. Pick based on your stamina and interests, or combine a few into one trip.",
    tipsTrikLabel: "Tips & Tricks",
    tipsTrikHeading: "Before You Go",
    kalenderLabel: "Events Calendar",
    kalenderHeading: (tahun: number) => `Holy Days & Celebrations ${tahun}`,
    kalenderIntro:
      "A year-round calendar of Balinese Hindu ceremonies and holy days, so your visit to Pelaga and Belok/Sidan can line up with the rhythm of local life.",
    polaPerjalananLabel: "Travel Patterns",
    itineraryHeading: "Sample Itineraries",
    itineraryIntro:
      "Three ready-made routes from the NEWA Tourism guidebook (Nature, Education, Wellness, Adventure) — follow them as-is or adjust to the time you have.",
    persiapanLabel: "Getting Ready",
    barangBawaanHeading: "What to Pack & Connectivity",
    sinyalWifiHeading: "Signal & Wi-Fi",
    ctaHeading: "Ready to Plan Your Own Trip?",
    ctaParagraph:
      "See every point on the area map, explore each destination in detail, or find the local dishes you shouldn't miss along the way.",
    ctaCariKuliner: "Explore Cuisine",
    unduhLabel: "Download",
    unduhHeading: "Take the Full Guide With You",
    unduhParagraph:
      'Download the "Jelajah Belok/Sidan & Pelaga" guidebook as a PDF to read anytime, including when signal is unstable on the road. Currently available in Indonesian only.',
    unduhButton: "Download Guidebook (Indonesian)",
  },

  tentang: {
    eyebrow: "About Us",
    h1: "Made by Students, for the Villages",
    introBefore:
      "visitbelokpelaga.com was created as part of KKN-PPM UGM Period II 2026, a community service program from Universitas Gadjah Mada that placed students from across disciplines in Desa Pelaga and Desa Belok/Sidan, Petang District, Badung Regency, Bali, for a full program period. On the ground, the unit is known as",
    unitHighlight: "Belok ke Pelaga",
    sponsorLabel: "Support",
    sponsorHeading: "Thank You for the Support",
    sponsorParagraph:
      "This unit's work programs wouldn't have been possible without support from many parties — sponsors, partners, and institutions who believed in what we're doing in Pelaga and Belok/Sidan. Thank you so much for all the support.",
    kontributorLabel: "Website Contributors",
    kontributorHeading: "Who Built This Website",
    kontributorIntro: (jumlahKontributor: number, jumlahTotal: number) =>
      `${jumlahKontributor} of this unit's ${jumlahTotal} students had a work program or consulting role that directly shaped visitbelokpelaga.com — from content research and design to technical development.`,
    satuUnitLabel: "One Unit, One Purpose",
    pendukungHeading: "The Full Belok ke Pelaga KKN-PPM UGM Period II 2026 Team",
    pendukungIntro: (jumlahKontributor: number, jumlahPendukung: number) =>
      `Beyond the ${jumlahKontributor} names above, ${jumlahPendukung} other students ran dozens of work programs across every field in Pelaga and Belok/Sidan — from Sciences and Health to Agriculture and Social Sciences. They're the ones who brought these villages to life on the ground, long before this website existed to tell their story.`,
    programHeading: "KKN-PPM UGM Period II 2026",
    programParagraphBefore:
      "KKN-PPM (Kuliah Kerja Nyata–Pembelajaran Pemberdayaan Masyarakat, or Real Work Lecture–Community Empowerment Learning) is a mandatory community service program for undergraduate students at Universitas Gadjah Mada. In Period II 2026, this unit was placed in Desa Pelaga and Desa Belok/Sidan, two villages connected by Tukad Bangkung Bridge, as the program's focus for one full KKN period. On the ground and online, the unit is known as",
    instagramLabel: "belokkepelaga on Instagram",
    jelajahiPelaga: "Explore Pelaga",
    jelajahiBelokSidan: "Explore Belok/Sidan",
  },

  peta: {
    label: "Area Map",
    h1: "One Map, Two Villages",
    intro:
      "Every attraction, restaurant & café, and place to stay in Desa Pelaga and Belok/Sidan on one map. Click a pin or the list alongside it for location details, then open directions straight to Google Maps.",
  },

  budaya: {
    eyebrow: "Culture",
    h1: "Passed Down Through Generations",
    intro:
      "Culture in Pelaga and Belok/Sidan lives through stories passed down generation to generation: the origin myths behind sacred temples, ceremonies repeated every full and new moon, and oral literature not yet fully written down.",
    heroCta: "Start Exploring",
    jejakSuciLabel: "Sacred Trails",
    jejakSuciHeading: "Tracing the Sacred Trails of Pelaga",
    unduhDokumenLabel: "Download Full Document",
    videoLabel: "Ethnographic Video",
    segeraHadirLabel: "Coming Soon",
    segeraHadirHeading: "Culture Programs in the Works",
    segeraHadirBadge: "Coming Soon",
    segeraHadirPenanggungJawabLabel: "Led by",
    ctaHeading: "Experience It in Pelaga and Belok/Sidan",
    ctaParagraph:
      "See the year-round calendar of holy days and celebrations in the Guide, explore this area's cultural destinations, or read the citrus farmers' knowledge behind its agrotourism orchards.",
    ctaLihatKalenderAcara: "View Events Calendar",
    ctaLihatPertanian: "See Orchard Knowledge",
  },

  pertanian: {
    eyebrow: "Agriculture & Agrotourism",
    h1: "The Story Behind the Orchards You Visit",
    intro:
      "Citrus, durian, asparagus, and coffee aren't just souvenirs or scenery along Pelaga and Belok/Sidan's agrotourism routes. Behind them is farmers' knowledge passed down through generations, and crop-care practices that keep evolving season to season.",
    heroCta: "Read the Farmers' Wisdom",
    heroKomoditasLabel: "Four Key Crops",
    kearifanLabel: "Local Knowledge",
    kearifanHeading: "Stories from Pelaga's Citrus Orchards",
    kearifanIntroText:
      "Not a farming manual from a government extension program, but oral knowledge observed and passed down by farmers themselves, orchard to orchard, season to season: one of the most rarely written forms of cultural heritage.",
    narasumberLabel: "Sources",
    unduhDokumenLabel: "Download Full Document",
    kalenderLabel: "Seasonal Calendar",
    kalenderHeading: "Fruit Fly Risk Indicator",
    kalenderIntro:
      "Read the way farmers read it, not from weather data, but from the patterns of flowering, young fruit, and harvest they've observed themselves, year after year.",
    kalenderCatatanLabel: "A Note on Method",
    kebunSehatLabel: "Orchard Knowledge & Practice",
    kebunSehatHeading: "A New Layer of the Same Wisdom",
    kebunSehatIntro:
      "Reading symptoms from leaf color and swapping stories between orchards is one layer of knowledge. Farmers in Pelaga and Belok/Sidan are now also embracing another, Integrated Pest Management (IPM), a more structured method for protecting citrus, durian, asparagus, and coffee, four crops that shape this area's identity just as much. Not a replacement for oral wisdom, but a new layer of the same story: how residents keep learning to care for the land they live on.",
    kebunSehatJumlahMasalah: (n: number) => `${n} diseases/pests covered`,
    prinsipPHTHeading: "Six Principles of Integrated Pest Management",
    unduhLabel: "Download",
    unduhHeading: "Take the Healthy Orchard Guide With You",
    unduhParagraph:
      "Download the full visual Healthy Orchard (Kebun Sehat) guide as a PDF: symptoms, prevention, and treatment for diseases and pests across each crop. Currently available in Indonesian only.",
    unduhButton: "Download Orchard Guide (Indonesian)",
    ctaHeading: "See It for Yourself at the Agrotourism Orchards",
    ctaParagraph:
      "Visit Agro Farming & Cultural Hub to see the citrus, coffee, and asparagus orchards behind this story, or explore the area's other sacred trails and cultural rituals.",
    ctaKunjungiAgro: "Visit Agro Farming & Cultural Hub",
    ctaLihatBudaya: "Explore Sacred Trails",
  },

  wisataPlus: {
    eyebrow: "WISATA+",
    h1: "Help Us Understand Your Experience",
    programLabel: "About the Program",
    hasilLabel: "Survey Results",
    hasilHeading: "Visitor Satisfaction, by the Numbers",
    hasilIntro: (jumlahResponden: number, periode: string) =>
      `Based on ${jumlahResponden} visitors surveyed on ${periode}, on a 1-5 satisfaction scale.`,
    csiLabel: "Customer Satisfaction Index",
    csiRataRataLabel: "Average across all aspects",
    skorPerAspekHeading: "Score per Aspect",
    metodologiLabel: "Methodology Notes",
    skorKategoriHeading: "Average Score Scale",
    csiKategoriHeading: "Customer Satisfaction Index Scale",
    skorMaksLabel: "of 5",
    evaluasiLabel: "Visitor Evaluation",
    disukaiHeading: "What Visitors Liked Most",
    ditingkatkanHeading: "What Needs Improvement",
    insightLabel: "Insight",
    insightHeading: "Preliminary Takeaway",
    formLabel: "Take the Survey",
    formHeading: "Have You Visited Pelaga or Belok/Sidan?",
    formParagraph:
      "Tell us about your experience through a short survey. Your feedback helps this tourism village keep improving.",
    formButton: "Take the Survey Now",
    ctaHeading: "Explore More of Pelaga and Belok/Sidan",
    ctaParagraph: "Check out the destinations and area map to plan your visit.",
  },

  notFound: {
    title: "Page Not Found",
    description:
      "The page you're looking for wasn't found. Head back to the homepage or explore Desa Pelaga and Belok/Sidan's tourist destinations.",
    label: "Page Not Found",
    h1: "This Trail Isn't on Our Map Yet",
    paragraph:
      "The page you're looking for wasn't found. The link may have changed, or the address may be mistyped. Let's get you back on the right trail.",
    ctaBeranda: "Back to Homepage",
    quickLinks: [
      { href: "/destinasi", label: "Destinations" },
      { href: "/desa/pelaga", label: "Pelaga Village" },
      { href: "/desa/belok-sidan", label: "Belok/Sidan Village" },
      { href: "/peta", label: "Area Map" },
    ],
    quickLinksAria: "Quick links",
  },

  kalenderAcara: {
    acaraTerdekat: "Upcoming Events",
    ariaBulanSebelumnya: "Previous month",
    ariaBulanBerikutnya: "Next month",
    legenda: "Gold-marked dates are holy days or celebrations — click for details",
    ariaTutup: "Close",
    ariaDialogAcara: (tanggal: string) => `Events on ${tanggal}`,
  },

  petaExplorer: {
    semuaLokasi: "All Locations",
    semuaKategori: "All Categories",
    semuaFasilitas: "All Facilities",
    menampilkan: (n: number, total: number) => `Showing ${n} of ${total} locations`,
    tidakAdaLokasi: "No locations match this filter.",
  },
} satisfies Dictionary;
