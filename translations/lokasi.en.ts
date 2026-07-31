import type { Lokasi } from "@/data/lokasi";
import { lokasiList } from "@/data/lokasi";
import type { Locale } from "@/lib/i18n";
import { destinasiTranslationsEn } from "./destinasi.en";

// Attraction-type entries are re-projected from data/destinasi.ts (same
// slug, same source text) — reuse destinasiTranslationsEn for those instead
// of duplicating content here. This file only covers the hand-authored
// amenities/accommodation/facility entries.

export const lokasiDeskripsiEn: Record<string, string> = {
  // Amenities
  "tikumbar-cafe":
    "An open-air café in Banjar Bukian set within a glamping and camping ground, serving local coffee and snacks with mountain views. Good for a work-from-café day.",
  "kopi-dmalu":
    "A coffee shop overlooking rice fields and hills, showcasing local Pelaga coffee. Signature menu includes espresso, cappuccino, manual brew, and kopi tubruk.",
  "bali-beans-plantation":
    "A crop-to-cup coffee plantation and processing center: its café side serves organic Balinese Arabica coffee. The same site is also listed as a coffee farm tour attraction.",
  "orane-cafe":
    "A modern café set within Belok/Sidan's rural surroundings, with open views toward Mount Agung. Serves coffee, non-coffee drinks, and main dishes.",
  "kiadan-coffee-farm-bali":
    "A simple coffee stall set amid a community-owned coffee farm in Banjar Kiadan. Serves manual-brew Pelaga Arabica, with the owner explaining the growing process firsthand.",
  "bali-jhon-swing":
    "The restaurant & café side of the swing-ride attraction, set against Pelaga's valleys and hills. The swing fee is usually separate from food.",
  "semanik-kopi":
    "A local coffee stall in the Banjar Semanik area. The guidebook lists it among cafés without a detailed description — field information still needs to be filled in.",
  "kopi-bali-arabica-badung-atp":
    "A coffee stall inside Badung Agro Techno Park, serving Arabica coffee with mountain views and a look at Tukad Bangkung Bridge.",
  "kantin-ayu":
    "A warung near Tukad Bangkung Bridge with a varied menu from Balinese to modern dishes. Specialties: homestyle nasi campur and fried chicken with sambal.",
  "warung-lawar-pan-gede":
    "A Balinese warung near Tukad Bangkung Bridge known for its lawar and sam-sam guling, with valley views.",
  "bakso-b2-manado":
    "A pork meatball (bakso) warung with savory broth and rica sambal, on Jl. Catur near Tukad Bangkung Bridge. Non-halal.",
  "warung-samsam-pelaga":
    "A babi guling/sam-sam warung perched on a cliffside along Jl. Catur with scenic views. Specialty: nasi samsam guling with cassava-leaf vegetables. Non-halal.",
  "pondok-gurami-asparagus-pelaga":
    "A freshwater-fish restaurant known for its crab/chicken asparagus soup and grilled gurami, using locally grown asparagus.",
  "waroeng-plaga-taste":
    "A trendy warung serving Plaga-style fried rice, burgers, and pasta at affordable prices.",
  "warung-bu-desi":
    "A warung serving nasi campur with shredded ayam betutu and sambal matah, perched at a high point with a direct view of Tukad Bangkung Bridge.",
  "warung-makan-summer-alam":
    "A freshwater-fish restaurant known for its mujair nyat-nyat, set against a backdrop of Tukad Bangkung Bridge and the Catur mountains.",
  "warung-makan-dwi-lestari":
    "An Indonesian restaurant serving Javanese nasi campur, rawon, and galangal fried chicken. Known for its mujair nyat-nyat and views of Tukad Bangkung Bridge.",
  "warung-bu-kadek-sri":
    "An Indonesian warung serving urab plecing vegetables and galangal fried chicken, also with mujair nyat-nyat on the menu.",
  "warung-jawa-halal":
    "A halal warung on Jl. Catur serving nasi rames, Lamongan-style chicken soto, and lalapan — one of the few halal options in the area.",
  "ack-pelaga":
    "A crispy fried chicken and local burger stall in Banjar Kiadan, near the start of the Mount Catur trailhead. Open into the evening.",
  "warung-mertha-giri-58":
    "A freshwater-fish restaurant on Jl. Catur serving crispy fried mujair and plecing kangkung.",
  "warung-pan-dipa":
    "A Balinese warung on Jl. Catur serving homestyle nasi campur, fried chicken with sambal, and lawar ayam.",
  "warung-alam-bali-18":
    "A warung in Banjar Belok serving chicken sate lilit and crispy fried duck, in a tidy setting with open views.",
  "warung-bu-ketut-ani":
    "An authentic Balinese-cooking warung in Banjar Kiadan serving mujair nyat-nyat, ayam betutu rice, and red rice with bean soup.",
  "yummy-kitchen":
    "A restaurant on Jl. Catur with generous portions and fresh ingredients, open morning to night. A frequent meeting point for local running/hash groups.",
  "warung-bu-ani-1":
    "A simple mujair/freshwater-fish warung in Belok/Sidan, open morning to afternoon. The menu is limited.",

  // Accommodation
  "pelaga-eco-park":
    "An eco-tourism-concept accommodation combining a stay with trekking, camping, and outdoor activities. Units come with hot water, a private balcony/terrace, and Wi-Fi.",
  "bagus-agro-pelaga-resort":
    "A star-rated resort built around wellness retreat and agrotourism concepts, surrounded by organic farms. Facilities: restaurant, swimming pool, spa, yoga pavilion, trekking trails, organic garden.",
  "the-bejalin-eco-retreat":
    "An exclusive retreat-style accommodation with private villas, modern bathrooms, a private balcony, and forest and valley views. Some units have a private pool.",
  "tikumbar-glamping":
    "A glamping and camping ground in Banjar Bukian, with tents/cabins equipped with a bed, bathroom, electricity, Wi-Fi in select areas, a café, and a campfire area.",
  "plaga-eco-village":
    "An eco-friendly, rural-style accommodation with rooms featuring hot water, Wi-Fi, a balcony, and farm or valley views. Some units have a living room.",
  "pondok-kanginan":
    "A simple stay in Banjar Lawak with a quiet rural atmosphere, surrounded by rice fields and coffee farms. Basic facilities: bedroom and bathroom.",

  // Facilities
  "spbu-pertamina-5480326":
    "A gas station in the Pelaga area, listed on Google Maps as \"Pertamina SPBU Pelaga.\"",
  "lapangan-umum-pelaga": "A public sports field in the Pelaga area.",
  "atm-bri": "A BRI ATM in the Pelaga area.",
  "apotek-alvaro-farma":
    "A pharmacy in the Pelaga area — according to visitor reviews, the only pharmacy in Pelaga.",
  "ayu-s-cellular": "A phone credit and accessories kiosk in the Pelaga area.",
  "abs-cellular": "A phone credit and accessories kiosk in the Belok/Sidan area.",
  "indomaret-point":
    "A minimarket in the Pelaga area, listed on Google Maps as \"Indomaret Pucak Mangu.\"",
  "bali-fortuna": "A minimarket in the Pelaga area.",
  "tara-merta-jaya":
    "A building-supplies/general store along the Jl. Catur corridor in Pelaga. Google Maps categorizes it as a hardware store.",
  "toko-amertha": "A minimarket in the Belok/Sidan area.",
  "rsud-suwiti": "A regional public hospital in the Pelaga area, open 24 hours.",
  "puskesmas-pembantu-bon": "An auxiliary community health clinic in Banjar Bon, Belok/Sidan.",
  "puskesmas-petang-2":
    "The district community health clinic in the Pelaga area, listed as \"Pukesmas Petang II.\"",
  "puskesmas-pembantu-desa-belok-sidan":
    "An auxiliary community health clinic in Belok/Sidan, next to the Belok/Sidan Village Office.",
  "express-ananda-laundry": "A laundry service in the Pelaga area.",
  "wahyu-laundry": "A laundry service in the Pelaga area.",
  "bagus-ag-laundry": "A laundry service in the Belok/Sidan area.",
  "pondok-pak-ria-sari-rejeki-laundry":
    "A laundry service in the Belok/Sidan area. Google Maps also categorizes it as accommodation, suggesting a dual-purpose property.",
  "bengkel-pande-auto-service": "A vehicle repair shop in the Pelaga area.",
  "bengkel-rizky-motor": "A motorbike repair shop in the Pelaga area.",
  "jaya-abadi-motor": "A motorbike repair shop in the Pelaga area.",
  "wb-motor": "A motorbike repair shop in the Belok/Sidan area.",
};

export const amenitiesRentangHargaEn: Record<string, string> = {
  "tikumbar-cafe": "Rp25,000 - Rp75,000",
  "kopi-dmalu": "Rp50,000 - Rp75,000",
  "bali-beans-plantation": "Rp50,000 - Rp100,000",
  "orane-cafe": "Rp25,000 - Rp50,000",
  "kiadan-coffee-farm-bali": "Rp10,000 - Rp25,000",
  "bali-jhon-swing": "Rp30,000 - Rp100,000",
  "semanik-kopi": "Not available yet",
  "kopi-bali-arabica-badung-atp": "Not available yet",
  "kantin-ayu": "Rp15,000 - Rp30,000",
  "warung-lawar-pan-gede": "Not available yet",
  "bakso-b2-manado": "Rp20,000 - Rp35,000",
  "warung-samsam-pelaga": "Rp25,000 - Rp40,000",
  "pondok-gurami-asparagus-pelaga": "Rp35,000 - Rp70,000",
  "waroeng-plaga-taste": "Rp20,000 - Rp45,000",
  "warung-bu-desi": "Rp15,000 - Rp25,000",
  "warung-makan-summer-alam": "Rp12,000 - Rp25,000",
  "warung-makan-dwi-lestari": "Rp15,000 - Rp30,000",
  "warung-bu-kadek-sri": "Rp15,000 - Rp25,000",
  "warung-jawa-halal": "Rp15,000 - Rp25,000",
  "ack-pelaga": "Rp12,000 - Rp25,000",
  "warung-mertha-giri-58": "Rp20,000 - Rp35,000",
  "warung-pan-dipa": "Rp15,000 - Rp30,000",
  "warung-alam-bali-18": "Rp25,000 - Rp50,000",
  "warung-bu-ketut-ani": "Around Rp28,000 per portion",
  "yummy-kitchen": "Not available yet",
  "warung-bu-ani-1": "Not available yet",
};

export function localizeLokasi(lokasi: Lokasi, locale: Locale): Lokasi {
  if (locale === "id") return lokasi;

  if (lokasi.jenis === "attraction") {
    const t = destinasiTranslationsEn[lokasi.slug];
    if (!t) return lokasi;
    return {
      ...lokasi,
      ...(t.nama ? { nama: t.nama } : {}),
      ...(t.deskripsi ? { deskripsi: t.deskripsi } : {}),
    };
  }

  const deskripsi = lokasiDeskripsiEn[lokasi.slug];
  const withDeskripsi = deskripsi ? { ...lokasi, deskripsi } : lokasi;

  if (withDeskripsi.jenis === "amenities") {
    const rentangHarga = amenitiesRentangHargaEn[withDeskripsi.slug];
    if (rentangHarga) return { ...withDeskripsi, rentangHarga };
  }

  return withDeskripsi;
}

export function localizedLokasiList(locale: Locale): Lokasi[] {
  return lokasiList.map((lokasi) => localizeLokasi(lokasi, locale));
}
