import type { Metadata } from "next";
import { PetaExplorer } from "@/components/sections/peta/PetaExplorer";
import { Ornamen } from "@/components/ui/Ornamen";
import { RevealOnView } from "@/components/ui/RevealOnView";
import { ScrollDrift } from "@/components/ui/ScrollDrift";
import { SectionRule } from "@/components/ui/SectionRule";
import { getDictionary } from "@/dictionaries";
import { toLocale } from "@/lib/i18n";
import { generatePageMetadata } from "@/lib/metadata";
import { localizedLokasiList } from "@/translations/lokasi.en";

interface PetaPageProps {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ lokasi?: string }>;
}

export async function generateMetadata({ params }: PetaPageProps): Promise<Metadata> {
  const locale = toLocale((await params).locale);
  const dict = getDictionary(locale);

  return generatePageMetadata({
    title: dict.peta.h1,
    description:
      locale === "en"
        ? "Interactive map of attractions, restaurants & cafés, and places to stay in Desa Pelaga and Belok/Sidan, Kecamatan Petang, Badung. Click a pin for details and directions straight from Google Maps."
        : "Peta interaktif tempat wisata, resto & cafe, serta akomodasi di Desa Pelaga dan Belok/Sidan, Kecamatan Petang, Badung. Klik pin untuk detail dan rute langsung dari Google Maps.",
    path: "/peta",
    locale,
  });
}

export default async function PetaPage({ params, searchParams }: PetaPageProps) {
  const locale = toLocale((await params).locale);
  const { lokasi: lokasiSlug } = await searchParams;
  const dict = getDictionary(locale);
  const lokasiList = localizedLokasiList(locale);
  const initialSelectedId = lokasiSlug
    ? lokasiList.find((lokasi) => lokasi.slug === lokasiSlug)?.id
    : undefined;

  return (
    <section className="relative overflow-hidden bg-cream-50 px-5 py-16 md:px-8 lg:px-16 lg:py-24">
      <div className="pointer-events-none absolute -top-12 right-0 z-0 hidden h-64 w-64 translate-x-1/4 text-gold-500/12 lg:block xl:h-80 xl:w-80">
        <ScrollDrift rotate={-60} y={70} className="h-full w-full">
          <Ornamen name="mandala-lotus" className="h-full w-full" />
        </ScrollDrift>
      </div>
      <div className="pointer-events-none absolute bottom-0 left-0 z-0 h-28 w-28 -translate-x-6 translate-y-6 text-dark-900/10">
        <RevealOnView variant="fade-float" className="h-full w-full">
          <ScrollDrift rotate={65} className="h-full w-full">
            <Ornamen name="corner-accent" className="h-full w-full" />
          </ScrollDrift>
        </RevealOnView>
      </div>
      <div className="pointer-events-none absolute top-1/2 left-1/2 z-0 hidden h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 text-dark-900/4 xl:block">
        <ScrollDrift scale={0.1} rotate={-10} className="h-full w-full">
          <Ornamen name="barong-face" className="h-full w-full" />
        </ScrollDrift>
      </div>

      <div className="relative mx-auto max-w-6xl">
        <SectionRule ornament="divider-horizontal" label={dict.peta.label} />

        <h1 className="mt-6 font-display text-display text-dark-900">{dict.peta.h1}</h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-cream-500">
          {dict.peta.intro}
        </p>

        <div className="mt-10">
          <PetaExplorer
            lokasiList={lokasiList}
            locale={locale}
            initialSelectedId={initialSelectedId}
            mahkotaOrnament={<Ornamen name="mahkota" className="h-full w-full" />}
            dividerOrnament={<Ornamen name="divider-vertical" className="h-full w-full" />}
          />
        </div>
      </div>
    </section>
  );
}
