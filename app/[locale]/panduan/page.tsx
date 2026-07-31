import {
  Bus,
  Camera,
  Car,
  Church,
  CircleCheck,
  Download,
  Footprints,
  MapPin,
  Plane,
  Shirt,
  SunMedium,
  Wifi,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { Metadata } from "next";
import { AktivitasCard } from "@/components/sections/panduan/AktivitasCard";
import { ItineraryTimeline } from "@/components/sections/panduan/ItineraryTimeline";
import { KalenderAcara } from "@/components/sections/panduan/KalenderAcara";
import { Button } from "@/components/ui/Button";
import { Ornamen } from "@/components/ui/Ornamen";
import { RevealOnView } from "@/components/ui/RevealOnView";
import { ScrollDrift } from "@/components/ui/ScrollDrift";
import { SectionRule } from "@/components/ui/SectionRule";
import { getDictionary } from "@/dictionaries";
import { TAHUN_KALENDER } from "@/data/kalender";
import type { IkonAkses } from "@/data/panduan";
import { DESTINASI_PHOTOS } from "@/lib/legacyPhotos";
import { localizedPath, toLocale } from "@/lib/i18n";
import { generatePageMetadata } from "@/lib/metadata";
import { eventListSchema } from "@/lib/schema";
import {
  localizedAksesibilitasList,
  localizedAktivitasList,
  localizedBarangBawaanList,
  localizedItineraryList,
  localizedKonektivitasParagraf,
  localizedTipsPraktisList,
} from "@/translations/panduan.en";
import { localizedKalenderAcaraList } from "@/translations/kalender.en";

interface PanduanPageProps {
  params: Promise<{ locale: string }>;
}

const GUIDEBOOK_URL =
  "https://drive.google.com/file/d/1Y1RzWV4-KYSjXfJitr9SMuF3l8eaABRB/view?usp=drive_link";

const AKSES_ICON: Record<IkonAkses, LucideIcon> = {
  pesawat: Plane,
  bus: Bus,
  mobil: Car,
};

const AKTIVITAS_FOTO_SLUG: Record<string, string> = {
  trekking: "air-terjun-nungnung",
  bersepeda: "jembatan-tukad-bangkung",
  agrowisata: "marigold-garden",
  "wisata-spiritual": "pura-puncak-mangu",
};

const TIPS_ICON: Record<string, LucideIcon> = {
  "tips-pakaian": Shirt,
  "tips-kendaraan": Car,
  "tips-izin-foto": Camera,
  "tips-waktu-kunjungan": SunMedium,
  "tips-alas-kaki": Footprints,
  "tips-kawasan-suci": Church,
};

export async function generateMetadata({ params }: PanduanPageProps): Promise<Metadata> {
  const locale = toLocale((await params).locale);
  const dict = getDictionary(locale);

  return generatePageMetadata({
    title: dict.panduan.h1,
    description:
      locale === "en"
        ? "A practical guide to planning your trip to Desa Pelaga and Belok/Sidan: getting there, activities, field tips, sample itineraries, and what to pack."
        : "Panduan praktis merencanakan perjalanan ke Desa Pelaga dan Belok/Sidan: aksesibilitas, ragam aktivitas, tips lapangan, contoh itinerary, dan barang bawaan.",
    path: "/panduan",
    locale,
  });
}

export default async function PanduanPage({ params }: PanduanPageProps) {
  const locale = toLocale((await params).locale);
  const dict = getDictionary(locale);
  const aksesibilitasList = localizedAksesibilitasList(locale);
  const tipsPraktisList = localizedTipsPraktisList(locale);
  const aktivitasList = localizedAktivitasList(locale);
  const itineraryList = localizedItineraryList(locale);
  const barangBawaanList = localizedBarangBawaanList(locale);
  const konektivitasParagraf = localizedKonektivitasParagraf(locale);
  const kalenderAcaraList = localizedKalenderAcaraList(locale);
  const [itinerary2d1n, itineraryHalfDay, itinerarySepeda] = itineraryList;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(eventListSchema(kalenderAcaraList, locale)),
        }}
      />

      {/* A) Opener, kanvas cream, diagram rute + teks, kebalikan tata letak hero /destinasi */}
      <section className="relative overflow-hidden bg-cream-50 px-5 py-16 md:px-8 lg:px-16 lg:py-24">
        <div className="pointer-events-none absolute -top-10 right-0 z-0 hidden h-56 w-56 translate-x-1/4 text-gold-500/10 lg:block xl:h-72 xl:w-72">
          <ScrollDrift rotate={-50} y={60} className="h-full w-full">
            <Ornamen name="mandala-simple" className="h-full w-full" />
          </ScrollDrift>
        </div>
        <div className="pointer-events-none absolute bottom-0 left-0 z-0 h-24 w-24 -translate-x-4 translate-y-4 text-dark-900/8">
          <RevealOnView variant="fade-float" className="h-full w-full">
            <ScrollDrift rotate={-45} className="h-full w-full">
              <Ornamen name="corner-accent" className="h-full w-full" />
            </ScrollDrift>
          </RevealOnView>
        </div>

        <div className="relative mx-auto grid max-w-6xl gap-14 lg:grid-cols-[2fr_3fr] lg:items-center lg:gap-14">
          {/* Diagram rute, bukan foto, menandai halaman ini soal logistik perjalanan, bukan cerita destinasi */}
          <RevealOnView
            variant="fade-up"
            className="relative order-2 mx-auto w-full max-w-sm lg:order-1 lg:mx-0"
          >
            <div className="pointer-events-none absolute -top-6 -left-6 z-0 hidden h-16 w-16 text-gold-400/30 lg:block">
              <ScrollDrift rotate={20} className="h-full w-full">
                <Ornamen name="lines-vertical" className="h-full w-full" />
              </ScrollDrift>
            </div>
            <div className="relative rounded-[4px] border border-cream-200 bg-cream-100/70 p-6 shadow-sm lg:p-8">
              <p className="text-caption font-semibold tracking-[0.2em] text-gold-600 uppercase">
                {dict.panduan.ruteMenujuKesini}
              </p>
              <ol className="relative mt-6">
                <div
                  aria-hidden="true"
                  className="absolute top-4 bottom-4 left-4 w-0 border-l-2 border-dashed border-gold-400/50"
                />
                <div className="space-y-6">
                  {aksesibilitasList.map((akses) => {
                    const Icon = AKSES_ICON[akses.ikon];
                    return (
                      <li key={akses.id} className="flex items-start gap-4">
                        <span className="relative z-10 inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-dark-900 text-gold-400">
                          <Icon size={14} strokeWidth={2} aria-hidden="true" />
                        </span>
                        <div>
                          <p className="font-display text-lg text-dark-900">{akses.asal}</p>
                          <p className="text-xs font-semibold tracking-wide text-gold-600 uppercase">
                            {akses.durasi}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                  <li className="flex items-start gap-4">
                    <span className="relative z-10 inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-gold-400 text-dark-900">
                      <MapPin size={14} strokeWidth={2} aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-display text-lg text-dark-900">{dict.panduan.sampaiTujuanNama}</p>
                      <p className="text-xs font-semibold tracking-wide text-gold-600 uppercase">
                        {dict.panduan.sampaiTujuanLabel}
                      </p>
                    </div>
                  </li>
                </div>
              </ol>
            </div>
          </RevealOnView>

          <div className="order-1 lg:order-2">
            <SectionRule ornament="divider-horizontal-wide" label={dict.panduan.eyebrow} />
            <h1 className="mt-6 max-w-xl font-display text-display text-dark-900">
              {dict.panduan.h1}
            </h1>
            <div className="relative mt-4 max-w-lg pl-6">
              <div className="pointer-events-none absolute top-1 left-0 z-0 hidden h-full w-3 text-gold-400/25 lg:block">
                <ScrollDrift y={20} className="h-full w-full">
                  <Ornamen name="divider-vertical" className="h-full w-full" />
                </ScrollDrift>
              </div>
              <p className="relative text-lg leading-relaxed text-cream-500">
                {dict.panduan.intro}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* B) Aksesibilitas, kanvas cream-100, baris asimetris */}
      <section className="relative overflow-hidden bg-cream-100 px-5 py-16 md:px-8 lg:px-16 lg:py-24">
        <div className="pointer-events-none absolute top-1/3 right-0 z-0 hidden h-72 w-72 translate-x-1/3 text-dark-900/5 lg:block xl:h-96 xl:w-96">
          <ScrollDrift rotate={-30} y={80} scale={0.1} className="h-full w-full">
            <Ornamen name="barong-face" className="h-full w-full" />
          </ScrollDrift>
        </div>

        <div className="relative mx-auto max-w-6xl">
          <div className="grid gap-8 lg:grid-cols-[1fr_2fr] lg:items-start">
            <div>
              <SectionRule ornament="divider-horizontal-2" label={dict.panduan.aksesibilitasLabel} />
              <h2 className="mt-6 font-display text-display text-dark-900">
                {dict.panduan.aksesibilitasHeading}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-cream-500">
                {dict.panduan.aksesibilitasIntro}
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-3">
              {aksesibilitasList.map((akses, index) => {
                const Icon = AKSES_ICON[akses.ikon];
                return (
                  <RevealOnView key={akses.id} variant="fade-up" delayMs={index * 100}>
                    <div className="flex h-full flex-col rounded-[4px] border border-cream-200 bg-cream-50 p-5">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-dark-900 text-cream-50">
                        <Icon size={18} strokeWidth={2} aria-hidden="true" />
                      </span>
                      <h3 className="mt-4 font-display text-lg text-dark-900">
                        {akses.asal}
                      </h3>
                      <p className="mt-1 text-sm font-semibold tracking-wide text-gold-600 uppercase">
                        {akses.durasi}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-cream-500">
                        {akses.rekomendasiTransportasi}
                      </p>
                    </div>
                  </RevealOnView>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* C) Ragam Pengalaman, kanvas cream */}
      <section className="relative overflow-hidden bg-cream-50 px-5 py-16 md:px-8 lg:px-16 lg:py-24">
        <div className="pointer-events-none absolute top-10 left-0 z-0 hidden h-32 w-8 -translate-x-2 text-gold-400/20 lg:block">
          <ScrollDrift y={50} className="h-full w-full">
            <Ornamen name="lines-vertical" className="h-full w-full" />
          </ScrollDrift>
        </div>
        <div className="pointer-events-none absolute top-1/2 right-0 z-0 hidden h-72 w-72 translate-x-1/3 -translate-y-1/2 text-gold-500/15 lg:block xl:h-96 xl:w-96">
          <ScrollDrift rotate={-90} y={80} className="h-full w-full">
            <Ornamen name="mandala-lotus" className="h-full w-full" />
          </ScrollDrift>
        </div>

        <div className="relative mx-auto max-w-6xl">
          <SectionRule ornament="divider-horizontal" label={dict.panduan.ragamPengalamanLabel} />
          <h2 className="mt-6 font-display text-display text-dark-900">
            {dict.panduan.aktivitasHeading}
          </h2>
          <p className="mt-4 max-w-2xl text-cream-500">
            {dict.panduan.aktivitasIntro}
          </p>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {aktivitasList.map((aktivitas, index) => (
              <RevealOnView key={aktivitas.id} variant="fade-up" delayMs={index * 80}>
                <AktivitasCard
                  aktivitas={aktivitas}
                  foto={DESTINASI_PHOTOS[AKTIVITAS_FOTO_SLUG[aktivitas.slug]]}
                  locale={locale}
                />
              </RevealOnView>
            ))}
          </div>
        </div>
      </section>

      {/* D) Tips & Trik, kanvas cream-100 */}
      <section className="relative overflow-hidden bg-cream-100 px-5 py-16 md:px-8 lg:px-16 lg:py-24">
        <div className="pointer-events-none absolute bottom-0 right-0 z-0 hidden h-72 w-72 translate-x-1/3 translate-y-1/4 text-gold-500/15 lg:block xl:h-96 xl:w-96">
          <ScrollDrift rotate={90} y={80} className="h-full w-full">
            <Ornamen name="mandala-lotus" className="h-full w-full" />
          </ScrollDrift>
        </div>

        <div className="relative mx-auto max-w-6xl">
          <SectionRule ornament="divider-horizontal-2" label={dict.panduan.tipsTrikLabel} />
          <h2 className="mt-6 font-display text-display text-dark-900">
            {dict.panduan.tipsTrikHeading}
          </h2>

          <ol className="mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2">
            {tipsPraktisList.map((tips, index) => {
              const TipIcon = TIPS_ICON[tips.id] ?? CircleCheck;
              return (
                <RevealOnView key={tips.id} variant="fade-up" delayMs={index * 60}>
                  <li className="flex gap-4">
                    <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-dark-900 text-gold-400">
                      <TipIcon size={18} strokeWidth={2} aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-semibold text-dark-900">{tips.judul}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-cream-500">
                        {tips.deskripsi}
                      </p>
                    </div>
                  </li>
                </RevealOnView>
              );
            })}
          </ol>
        </div>
      </section>

      {/* E) Kalender Acara, kanvas cream — pakai mahkota & ornamen-vertical,
      motif ceremonial yang belum dipakai section lain di halaman ini */}
      <section className="relative overflow-hidden bg-cream-50 px-5 py-16 md:px-8 lg:px-16 lg:py-24">
        <div className="pointer-events-none absolute -top-6 right-0 z-0 hidden h-72 w-56 translate-x-1/5 text-gold-500/10 lg:block xl:h-96 xl:w-72">
          <ScrollDrift rotate={12} y={70} className="h-full w-full">
            <Ornamen name="mahkota" className="h-full w-full" />
          </ScrollDrift>
        </div>
        <div className="pointer-events-none absolute bottom-0 left-4 z-0 hidden h-40 w-16 translate-y-1/4 text-dark-900/8 lg:block">
          <RevealOnView variant="fade-float" className="h-full w-full">
            <ScrollDrift rotate={-8} y={30} className="h-full w-full">
              <Ornamen name="ornamen-vertical" className="h-full w-full" />
            </ScrollDrift>
          </RevealOnView>
        </div>

        <div className="relative mx-auto max-w-6xl">
          <SectionRule ornament="divider-horizontal-2" label={dict.panduan.kalenderLabel} />
          <h2 className="mt-6 font-display text-display text-dark-900">
            {dict.panduan.kalenderHeading(TAHUN_KALENDER)}
          </h2>
          <p className="mt-4 max-w-2xl text-cream-500">
            {dict.panduan.kalenderIntro}
          </p>

          <div className="mt-12">
            <KalenderAcara
              acaraList={kalenderAcaraList}
              locale={locale}
              terdekatOrnament={
                <Ornamen name="divider-vertical" className="h-full w-full" />
              }
            />
          </div>
        </div>
      </section>

      {/* F) Contoh Itinerary, kanvas cream-100 */}
      <section className="relative overflow-hidden bg-cream-100 px-5 py-16 md:px-8 lg:px-16 lg:py-24">
        <div className="pointer-events-none absolute top-1/2 left-1/2 z-0 hidden h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 text-dark-900/4 xl:block">
          <ScrollDrift scale={0.1} rotate={-10} className="h-full w-full">
            <Ornamen name="barong-complex" className="h-full w-full" />
          </ScrollDrift>
        </div>

        <div className="relative mx-auto max-w-6xl">
          <SectionRule ornament="divider-horizontal-wide" label={dict.panduan.polaPerjalananLabel} />
          <h2 className="mt-6 font-display text-display text-dark-900">
            {dict.panduan.itineraryHeading}
          </h2>
          <p className="mt-4 max-w-2xl text-cream-500">
            {dict.panduan.itineraryIntro}
          </p>

          <div className="mt-14 grid gap-16 lg:grid-cols-2 lg:gap-12">
            <RevealOnView variant="fade-up">
              <ItineraryTimeline itinerary={itinerary2d1n} locale={locale} />
            </RevealOnView>
            <RevealOnView variant="fade-up" delayMs={100}>
              <ItineraryTimeline itinerary={itineraryHalfDay} locale={locale} />
            </RevealOnView>
          </div>

          <div className="mt-16 max-w-xl border-t border-cream-200 pt-14">
            <RevealOnView variant="fade-up">
              <ItineraryTimeline itinerary={itinerarySepeda} locale={locale} />
            </RevealOnView>
          </div>
        </div>
      </section>

      {/* G) Barang Bawaan + Konektivitas, kanvas cream, dua kolom asimetris */}
      <section className="relative overflow-hidden bg-cream-50 px-5 py-16 md:px-8 lg:px-16 lg:py-24">
        <div className="pointer-events-none absolute top-4 left-1/2 z-0 hidden h-16 w-6 -translate-x-1/2 text-gold-400/30 lg:block">
          <ScrollDrift y={20} rotate={10} className="h-full w-full">
            <Ornamen name="floral-vertical" className="h-full w-full" />
          </ScrollDrift>
        </div>

        <div className="relative mx-auto max-w-6xl">
          <SectionRule ornament="divider-horizontal" label={dict.panduan.persiapanLabel} />
          <h2 className="mt-6 font-display text-display text-dark-900">
            {dict.panduan.barangBawaanHeading}
          </h2>

          <div className="mt-12 grid gap-16 lg:grid-cols-[2fr_1fr]">
            <div className="grid gap-8 sm:grid-cols-3">
              {barangBawaanList.map((kategori) => (
                <div key={kategori.kategori}>
                  <h3 className="font-display text-lg text-dark-900">
                    {kategori.kategori}
                  </h3>
                  <ul className="mt-3 space-y-2.5">
                    {kategori.item.map((item) => (
                      <li key={item} className="flex gap-2 text-sm text-cream-500">
                        <CircleCheck
                          className="mt-0.5 size-4 shrink-0 text-gold-600"
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="border-t border-cream-200 pt-8 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-8">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-dark-900 text-cream-50">
                <Wifi size={18} strokeWidth={2} aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-display text-lg text-dark-900">
                {dict.panduan.sinyalWifiHeading}
              </h3>
              <div className="mt-3 space-y-3">
                {konektivitasParagraf.map((paragraf, index) => (
                  <p key={index} className="text-sm leading-relaxed text-cream-500">
                    {paragraf}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* H) CTA, kanvas cream-100 */}
      <section className="relative overflow-hidden bg-cream-100 px-5 py-24 text-center md:px-8 lg:px-16">
        <div className="pointer-events-none absolute top-1/2 left-1/2 z-0 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 text-gold-500/10">
          <ScrollDrift rotate={100} scale={0.2} className="h-full w-full">
            <Ornamen name="mandala-simple" className="h-full w-full" />
          </ScrollDrift>
        </div>

        <div className="relative mx-auto max-w-2xl">
          <SectionRule ornament="divider-horizontal-wide" className="mx-auto justify-center" />
          <h2 className="mt-8 font-display text-display text-dark-900">
            {dict.panduan.ctaHeading}
          </h2>
          <p className="mt-4 text-lg text-cream-500">
            {dict.panduan.ctaParagraph}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button href={localizedPath("/peta", locale)} variant="primary" size="lg">
              {dict.common.ctaBukaPetaKawasan}
            </Button>
            <Button href={localizedPath("/destinasi", locale)} variant="secondary" size="lg">
              {dict.common.ctaJelajahiDestinasi}
            </Button>
            <Button href={localizedPath("/gastronomi", locale)} variant="ghost" size="lg">
              {dict.panduan.ctaCariKuliner}
            </Button>
          </div>
        </div>
      </section>

      {/* I) Unduh Guidebook, kanvas cream, penutup halaman */}
      <section className="relative overflow-hidden bg-cream-50 px-5 py-16 md:px-8 lg:px-16 lg:py-24">
        <div className="pointer-events-none absolute top-8 right-8 z-0 hidden h-20 w-20 text-gold-400/25 lg:block">
          <ScrollDrift rotate={40} className="h-full w-full">
            <Ornamen name="crown" className="h-full w-full" />
          </ScrollDrift>
        </div>
        <div className="pointer-events-none absolute bottom-0 left-0 z-0 hidden h-64 w-64 -translate-x-1/3 translate-y-1/4 text-dark-900/5 lg:block">
          <ScrollDrift rotate={20} scale={0.1} className="h-full w-full">
            <Ornamen name="barong-face" className="h-full w-full" />
          </ScrollDrift>
        </div>

        <div className="relative mx-auto max-w-4xl">
          <SectionRule ornament="divider-horizontal" label={dict.panduan.unduhLabel} />

          <RevealOnView variant="fade-up" delayMs={80}>
            <div className="mt-10 flex flex-col items-start gap-8 rounded-[4px] border border-cream-200 bg-cream-50 p-8 shadow-sm sm:flex-row sm:items-center lg:p-10">
              <span className="inline-flex size-14 shrink-0 items-center justify-center rounded-full bg-dark-900 text-gold-400">
                <Download size={24} strokeWidth={2} aria-hidden="true" />
              </span>
              <div className="flex-1">
                <h2 className="font-display text-title text-dark-900">
                  {dict.panduan.unduhHeading}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-cream-500 sm:text-base">
                  {dict.panduan.unduhParagraph}
                </p>
              </div>
              <Button
                href={GUIDEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                size="lg"
                iconLeft={<Download className="size-5" aria-hidden="true" />}
                className="w-full shrink-0 sm:w-auto"
              >
                {dict.panduan.unduhButton}
              </Button>
            </div>
          </RevealOnView>
        </div>
      </section>
    </>
  );
}
