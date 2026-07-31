import type { Desa } from "@/data/desa";
import { desaList } from "@/data/desa";
import type { DesaSlug } from "@/data/destinasi";
import type { Locale } from "@/lib/i18n";

type DesaTranslation = Partial<Pick<Desa, "nama" | "deskripsi" | "komoditasUnggulan">>;

export const desaTranslationsEn: Record<DesaSlug, DesaTranslation> = {
  pelaga: {
    nama: "Pelaga Village",
    deskripsi:
      "A tourism village in Kecamatan Petang, Kabupaten Badung, set in the highlands at 700-800 masl with cool air, asparagus and coffee farms, and the gateway to the Belok/Sidan area.",
    komoditasUnggulan: ["Asparagus", "Coffee", "Citrus", "Avocado"],
  },
  "belok-sidan": {
    nama: "Belok/Sidan Village",
    deskripsi:
      "A tourism village at 1,500 masl north of Pelaga, reached via Tukad Bangkung Bridge, known for its marigold (gumitir) flower fields and cooler mountain air.",
    komoditasUnggulan: ["Citrus", "Coffee", "Vegetables", "Marigold Flowers"],
  },
};

export function localizeDesa(desa: Desa, locale: Locale): Desa {
  if (locale === "id") return desa;
  const t = desaTranslationsEn[desa.slug];
  if (!t) return desa;
  return { ...desa, ...t };
}

export function localizedDesaList(locale: Locale): Desa[] {
  return desaList.map((d) => localizeDesa(d, locale));
}

export interface DesaNarasi {
  tagline: string;
  cerita: string[];
}

export const desaNarasiEn: Record<DesaSlug, DesaNarasi> = {
  pelaga: {
    tagline: "Gateway to Highland Petang",
    cerita: [
      "Pelaga is the first entry point as the road starts climbing out of Ubud. The air gradually cools, asparagus and coffee farms replace the rice fields, and morning fog hangs over the small valleys along Jl. Catur.",
      "From here, visitors can descend hundreds of steps to Nungnung Waterfall, climb Mount Catur to Pura Puncak Mangu, or pause at Tukad Bangkung Bridge before continuing on to Belok/Sidan.",
    ],
  },
  "belok-sidan": {
    tagline: "Highland Flower Fields North of Pelaga",
    cerita: [
      "Belok/Sidan sits hundreds of meters higher than Pelaga, reached via Tukad Bangkung Bridge. The air is colder, and the sweep of orange marigold (gumitir) flowers is the easiest landmark to recognize as soon as you enter the area.",
      "Beyond the flower fields, this village is also home to residents' coffee and citrus farms, a waterfall that's still quiet, and highland forest trekking trails that remain largely untouched.",
    ],
  },
};
