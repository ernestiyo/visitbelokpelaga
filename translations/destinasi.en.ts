import type { Destinasi } from "@/data/destinasi";
import { destinasiList } from "@/data/destinasi";
import type { Locale } from "@/lib/i18n";

type DestinasiTranslation = Partial<
  Pick<Destinasi, "nama" | "deskripsi" | "highlight" | "tips" | "faq">
>;

/**
 * English content keyed by slug. Only translated fields are listed — id,
 * slug, desa, kategori, koordinat, jamBuka, and hargaTiket are never
 * duplicated here since they aren't language-dependent.
 */
export const destinasiTranslationsEn: Record<string, DestinasiTranslation> = {
  "air-terjun-nungnung": {
    nama: "Nungnung Waterfall",
    deskripsi:
      "A roughly 50-meter waterfall with a powerful year-round flow, surrounded by dense green vegetation. Reached by descending hundreds of steps from the parking area.",
    highlight: [
      "The tallest waterfall in the Petang area",
      "A stepped descent with views over a green valley",
      "A natural pool for swimming at the base of the falls",
    ],
    tips: [
      "Come in the morning while the water is still clear and the area isn't crowded yet",
      "Wear non-slip footwear — the steps down to the waterfall are steep and can be slippery",
      "Bring a change of clothes if you plan to swim in the pool below the falls",
    ],
    faq: [
      {
        pertanyaan: "How tall is Nungnung Waterfall?",
        jawaban:
          "Nungnung Waterfall is about 50 meters tall, making it one of the tallest waterfalls in Bali.",
      },
      {
        pertanyaan: "Do I need to trek to reach it?",
        jawaban:
          "Yes — visitors need to descend hundreds of steps from the parking area down to the base of the waterfall.",
      },
      {
        pertanyaan: "How much is the entrance ticket?",
        jawaban:
          "Around Rp30,000 per person based on visitor reports — this hasn't been officially confirmed by the site management, so bring enough cash just in case.",
      },
    ],
  },
  "air-terjun-tukad-bangkung": {
    nama: "Tukad Bangkung Waterfall",
    deskripsi:
      "A hidden-gem waterfall in Banjar Bukian with a calm, cool atmosphere, reached via a stepped path surrounded by dense trees and greenery.",
    highlight: [
      "A quiet spot, not yet as busy as Nungnung Waterfall",
      "Reached via steps set among dense trees",
      "Located in Banjar Bukian, in the same corridor as Tikumbar Glamping",
    ],
    tips: [
      "There's no official ticket price yet — check with locals or the site caretakers before heading out",
    ],
  },
  "pura-puncak-mangu": {
    deskripsi:
      "A Kahyangan Jagat temple atop Mount Catur (roughly 2,096 masl), guardian of Bali's northwest direction and dedicated to Dewa Sangkara, home to an ancient stone lingga from the Megalithic era.",
    highlight: [
      "Bali's highest temple, held in deep spiritual regard",
      "Home to an ancient stone lingga from the Megalithic era",
      "Reached via a forest trekking trail to the summit of Mount Catur",
    ],
    tips: [
      "Dress modestly, as this is a sanctified temple",
      "Use a local guide — the forest trail is easy to lose without one",
      "Start the climb early so you reach the summit while the weather is still clear",
    ],
    faq: [
      {
        pertanyaan: "Can non-Hindu visitors come here?",
        jawaban:
          "Yes, as long as visitors remain respectful and follow local customs — this is an active temple still used for prayer.",
      },
      {
        pertanyaan: "Why is it called Bali's highest temple?",
        jawaban:
          "Pura Puncak Mangu sits atop Mount Catur, one of the highest points along Bali's mountain range, making it the highest-elevation temple on the island.",
      },
      {
        pertanyaan: "Do I need a guide to trek here?",
        jawaban:
          "It's strongly recommended — the forest trail to the summit isn't fully signposted yet.",
      },
    ],
  },
  "gunung-catur-via-pelaga": {
    nama: "Mount Catur via Pelaga",
    deskripsi:
      "A 2,096-masl mountain with a trekking trail through tropical rainforest, with panoramic views of Lake Beratan, Mount Batur, and Mount Abang. The round trip takes about 4-5 hours.",
    highlight: [
      "A 2,096-masl summit with panoramic views of Lake Beratan, Mount Batur, and Mount Abang",
      "A trekking trail through tropical rainforest",
      "Shares its trail with Pura Puncak Mangu at the highest point",
    ],
    tips: [
      "Start the climb before 9am so the weather at the summit is still clear",
      "Use a local guide — the forest trail is easy to lose without one",
      "Bring enough supplies — the round trip takes about 4-5 hours",
    ],
    faq: [
      {
        pertanyaan: "How long does the Mount Catur climb take?",
        jawaban:
          "The round trip generally takes about 4-5 hours, depending on physical condition and weather.",
      },
    ],
  },
  "goa-maria-ratu-surga": {
    deskripsi:
      "A Catholic pilgrimage site amid the green expanse of Desa Pelaga, surrounded by shady trees and fresh mountain air. Visitors can pray the Rosary, light a candle, or simply enjoy the quiet.",
    highlight: [
      "A Catholic pilgrimage site set in Pelaga's green landscape",
      "A peaceful place to pray the Rosary or simply sit in quiet",
      "The cool mountain air typical of highland Petang",
    ],
    tips: [
      "Keep quiet and be respectful — this is an active place of worship",
      "There's no official opening hours yet; it's generally visited during the day, as most pilgrims do",
    ],
  },
  "green-asparagus-ayulestari": {
    deskripsi:
      "An asparagus farm in Banjar Bukian, one of Desa Pelaga's asparagus-growing centers. Visitors can see the farm firsthand and the process from planting to harvest.",
    highlight: [
      "A hub for Pelaga's signature asparagus farming",
      "See the planting-to-harvest process up close",
      "Located in Banjar Bukian",
    ],
  },
  "lala-farm": {
    deskripsi:
      "A local farm/smallholding in the Pelaga area. The guidebook lists it among the attractions without a detailed description — field information still needs to be filled in.",
    tips: [
      "No official description yet from the guidebook or Google Maps — a field visit is recommended before promoting this spot",
    ],
  },
  "bali-jhon-swing": {
    deskripsi:
      "A destination combining a restaurant, café, and swing rides set against Pelaga's valleys and hills. The swing fee is usually separate from food.",
    highlight: [
      "A giant swing set against Pelaga's green valley",
      "A classic social-media photo and video spot",
      "An on-site café for a break before or after the ride",
    ],
    tips: [
      "Book a swing slot ahead during holiday season, as capacity is limited",
      "Follow the staff's safety instructions before trying the ride",
      "Come in the morning for the best light for photos and video",
    ],
    faq: [
      {
        pertanyaan: "Does the ticket price include food at the café?",
        jawaban:
          "No — the swing ride fee is separate from the café menu (roughly Rp30,000-Rp100,000), which is on the same site.",
      },
    ],
  },
  "jembatan-tukad-bangkung": {
    nama: "Tukad Bangkung Bridge",
    deskripsi:
      "Bali's tallest bridge (pillars about 71 m high, 360 m long), with views over Petang's valleys and tropical forest. A popular stop along Jl. Catur and a landmark for many nearby food stalls.",
    highlight: [
      "One of the tallest bridges in Asia, with pillars about 71 meters high",
      "Valley and mountain views from up high",
      "The main landmark for food stalls, cafés, and cycling routes in the Petang area",
    ],
    tips: [
      "Stop only in the areas provided for photos — avoid stopping in the middle of the traffic lane",
      "Visit on a clear day so the valley view isn't obscured by fog",
      "Bring a jacket — it gets quite windy up on the bridge",
    ],
    faq: [
      {
        pertanyaan: "Is there a fee to enjoy the view from this bridge?",
        jawaban:
          "No entrance fee — the bridge is a public road connecting Pelaga and Belok/Sidan.",
      },
    ],
  },
  "agro-farming-cultural-hub": {
    deskripsi:
      "An agrotourism area combining education on asparagus, coffee, and citrus farming with cultural experiences from the Pelaga community.",
    highlight: [
      "Learn about highland asparagus and coffee farming",
      "Hands-on fruit and vegetable picking",
      "Local cultural performances and crafts",
    ],
    tips: [
      "Book the farm education tour in advance to get a local farmer guide",
      "Be sure to try coffee processed by local farmers at the stall on site",
      "Visit during asparagus or citrus harvest season for the best picking experience",
    ],
    faq: [
      {
        pertanyaan: "What activities are available here?",
        jawaban:
          "Visitors can join an asparagus and coffee farm education tour, sample local produce, and watch local cultural performances.",
      },
      {
        pertanyaan: "What's the entrance fee?",
        jawaban:
          "Around Rp30,000 per person, with an additional fee for the farm education tour package.",
      },
    ],
  },
  "trekking-semanik": {
    nama: "Semanik Trek",
    deskripsi:
      "A trekking trail through the hills and along the Semanik river, with views of terraced rice fields and highland tropical forest.",
    highlight: [
      "A trail crossing rivers and terraced rice fields",
      "Cool air and tropical forest scenery",
      "Suited to light-to-moderate trekking",
    ],
    tips: [
      "Wear trekking shoes — the trail crosses the river at several points",
      "Bring enough water, as there are few food stalls along the trail",
      "Follow a local guide, especially in the rainy season when the river can rise",
    ],
    faq: [
      {
        pertanyaan: "How long does the Semanik trek take?",
        jawaban:
          "The trek generally takes 2-4 hours depending on the route and the group's walking pace.",
      },
    ],
  },
  "desa-wisata-pucak-tinggan": {
    nama: "Pucak Tinggan Tourism Village",
    deskripsi:
      "A community-based tourism village offering cultural experiences, local food, and views of Pelaga's highland farms.",
    highlight: [
      "Cultural experiences and direct interaction with the local community",
      "Local dishes typical of highland Pelaga",
      "Views of green farms and hills",
    ],
    tips: [
      "Contact the local tourism awareness group (Pokdarwis) to arrange a visit and cultural package",
    ],
  },
  "marigold-garden": {
    deskripsi:
      "A sweep of orange marigold flowers that's become an icon of Belok/Sidan's rural landscape, listed on Google Maps as \"Marigold (Gumitir Garden).\" Prettiest in bloom season, morning (7-9am) or afternoon (3-5pm).",
    highlight: [
      "An iconic sweep of orange marigold (gumitir) flowers unique to Belok/Sidan",
      "Mountain backdrop and cool highland air",
      "A favorite photo spot for visitors and photographers",
    ],
    tips: [
      "Visit in the morning (7-9am) or afternoon (3-5pm) when the light is best for photos",
      "Blooming is seasonal — check the field's condition before making the trip",
      "Respect the farmers' growing area and stay on the paths provided",
    ],
    faq: [
      {
        pertanyaan: "Do the marigolds bloom year-round?",
        jawaban:
          "No, this field is seasonal. It's best to confirm the bloom status before visiting.",
      },
    ],
  },
  "air-terjun-penikit": {
    nama: "Penikit Waterfall",
    deskripsi:
      "A hidden waterfall in Desa Belok/Sidan reached via a footpath through green trees, listed on Google Maps as \"Niagara Penikit\" (Banjar Penikit). Far quieter than the area's more popular spots.",
    highlight: [
      "A hidden, much quieter spot than the area's more popular waterfalls",
      "Set in Banjar Penikit, surrounded by green trees",
      "Some reviews mention a nearby hot spring",
    ],
    tips: [
      "Wear non-slip footwear — the footpath to the site can be slippery",
    ],
  },
  "asparagus-belok-sidan": {
    nama: "Belok Sidan Asparagus Farm",
    deskripsi:
      "An asparagus farm in Banjar Penikit with a quality harvest, tended by experienced farmers.",
    highlight: [
      "A hub of asparagus farming in Banjar Penikit",
      "Managed directly by experienced farmers",
    ],
  },
  "badung-agro-techno-park": {
    deskripsi:
      "A development center for North Badung's highland agriculture, combining farming, innovation, education, and agrotourism. Its main draw is Arabica coffee cultivation.",
    highlight: [
      "An education and innovation hub for North Badung highland agriculture",
      "Focused on Arabica coffee cultivation",
      "An on-site café (Kopi Bali Arabica Badung ATP)",
    ],
    tips: [
      "Parking and entry are generally free, according to visitor reviews",
    ],
  },
  "bali-beans-plantation": {
    deskripsi:
      "A coffee plantation and processing center run on a crop-to-cup concept, complete with roasting facilities, farm tours, and organic Balinese Arabica coffee-tasting packages.",
    highlight: [
      "A crop-to-cup concept: see the farm-to-roasting process firsthand",
      "Organic Balinese Arabica coffee-tasting packages",
      "An integrated café on site",
    ],
  },
  "air-terjun-sudamala": {
    nama: "Sudamala Waterfall",
    deskripsi:
      "A hidden, still-pristine waterfall in the forests of Belok/Sidan, reached via a short trek past local citrus and coffee farms.",
    highlight: [
      "A natural setting, still rarely visited",
      "A short trek past local citrus and coffee farms",
      "Clear water straight from the highland forest",
    ],
    tips: [
      "Use a local guide — the route isn't fully clear yet",
      "Wear non-slip footwear — the trail can be slippery in the rainy season",
    ],
  },
  "trekking-hutan": {
    nama: "Belok/Sidan Forest Trek",
    deskripsi:
      "A trekking trail through natural forest at 1,500 masl, with cool air and the dense vegetation typical of northern Bali's highlands.",
    highlight: [
      "A natural forest trail at 1,500 masl",
      "Cool air and dense mountain-forest vegetation",
    ],
    tips: [
      "Use a local guide — the forest trail is fairly extensive and easy to get lost in",
      "Bring a warm jacket — it can get colder inside the forest than expected",
    ],
  },
  "kebun-jeruk-kopi": {
    nama: "Citrus & Coffee Farm",
    deskripsi:
      "A citrus and coffee farm run by Belok/Sidan residents, offering hands-on picking and tasting at 1,500 masl.",
    highlight: [
      "Pick citrus and coffee straight from the farm",
      "Taste coffee processed by local farmers",
    ],
    tips: [
      "Visit during citrus harvest season for the best picking experience",
    ],
  },
};

export function localizeDestinasi(destinasi: Destinasi, locale: Locale): Destinasi {
  if (locale === "id") return destinasi;
  const t = destinasiTranslationsEn[destinasi.slug];
  if (!t) return destinasi;
  return { ...destinasi, ...t };
}

export function localizedDestinasiList(locale: Locale): Destinasi[] {
  return destinasiList.map((d) => localizeDestinasi(d, locale));
}
