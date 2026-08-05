import {
  ClipboardCheck,
  ExternalLink,
  Gauge,
  Heart,
  Lightbulb,
  Users,
  Wrench,
} from "lucide-react";
import type { Metadata } from "next";
import { AspekKepuasanChart } from "@/components/sections/wisata-plus/AspekKepuasanChart";
import { Button } from "@/components/ui/Button";
import { Ornamen } from "@/components/ui/Ornamen";
import { RevealOnView } from "@/components/ui/RevealOnView";
import { ScrollDrift } from "@/components/ui/ScrollDrift";
import { SectionRule } from "@/components/ui/SectionRule";
import { getDictionary } from "@/dictionaries";
import { csiPercent, csiRataRata, googleFormUrl, jumlahResponden } from "@/data/wisataPlus";
import { formatNumber } from "@/lib/format";
import { localizedPath, toLocale } from "@/lib/i18n";
import { generatePageMetadata } from "@/lib/metadata";
import { wisataPlusRatingSchema } from "@/lib/schema";
import {
  localizedAspekDisukaiList,
  localizedAspekDitingkatkanList,
  localizedAspekKepuasanList,
  localizedCsiCatatanInterval,
  localizedCsiKategori,
  localizedCsiKategoriRanges,
  localizedInsightParagraph,
  localizedPeriodeSurvei,
  localizedProgramOverviewParagraf,
  localizedSkorKategoriRanges,
} from "@/translations/wisataPlus.en";

interface WisataPlusPageProps {
  params: Promise<{ locale: string }>;
}

const DESA_WISATA_NAME = "Desa Wisata Pelaga & Belok/Sidan";

export async function generateMetadata({ params }: WisataPlusPageProps): Promise<Metadata> {
  const locale = toLocale((await params).locale);
  const dict = getDictionary(locale);

  return generatePageMetadata({
    title: dict.wisataPlus.h1,
    description:
      locale === "en"
        ? "WISATA+ visitor-satisfaction survey results for Desa Pelaga: a Customer Satisfaction Index of 88.4% from 30 visitors, aspect-by-aspect scores, and a feedback form for future visitors."
        : "Hasil survei kepuasan wisatawan WISATA+ untuk Desa Pelaga: Customer Satisfaction Index 88,4% dari 30 wisatawan, skor tiap aspek, dan formulir masukan untuk pengunjung berikutnya.",
    path: "/wisata-plus",
    locale,
  });
}

export default async function WisataPlusPage({ params }: WisataPlusPageProps) {
  const locale = toLocale((await params).locale);
  const fullDict = getDictionary(locale);
  const dict = fullDict.wisataPlus;

  const programOverviewParagraf = localizedProgramOverviewParagraf(locale);
  const aspekKepuasanList = localizedAspekKepuasanList(locale);
  const csiKategori = localizedCsiKategori(locale);
  const csiCatatanInterval = localizedCsiCatatanInterval(locale);
  const skorKategoriRanges = localizedSkorKategoriRanges(locale);
  const csiKategoriRanges = localizedCsiKategoriRanges(locale);
  const aspekDisukaiList = localizedAspekDisukaiList(locale);
  const aspekDitingkatkanList = localizedAspekDitingkatkanList(locale);
  const insightParagraph = localizedInsightParagraph(locale);
  const periodeSurvei = localizedPeriodeSurvei(locale);

  const kepuasanKeseluruhan = aspekKepuasanList.find((aspek) => aspek.id === "kepuasan-keseluruhan");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            wisataPlusRatingSchema(
              {
                name: DESA_WISATA_NAME,
                description: programOverviewParagraf[0] ?? dict.h1,
                ratingValue: kepuasanKeseluruhan?.rataRata ?? csiRataRata,
                reviewCount: jumlahResponden,
              },
              locale,
            ),
          ),
        }}
      />

      {/* A) Opener, kanvas cream */}
      <section className="relative overflow-hidden bg-cream-50 px-5 py-16 md:px-8 lg:px-16 lg:py-24">
        <div className="pointer-events-none absolute -top-10 right-0 z-0 hidden h-56 w-56 translate-x-1/4 text-gold-500/10 lg:block xl:h-72 xl:w-72">
          <ScrollDrift rotate={-30} y={60} className="h-full w-full">
            <Ornamen name="mandala-simple" className="h-full w-full" />
          </ScrollDrift>
        </div>

        <div className="relative mx-auto max-w-6xl">
          <SectionRule ornament="divider-horizontal-wide" label={dict.eyebrow} />
          <h1 className="mt-6 max-w-2xl font-display text-display text-dark-900">{dict.h1}</h1>
          <div className="mt-8 max-w-2xl space-y-4">
            {programOverviewParagraf.map((paragraf, index) => (
              <p
                key={index}
                className={
                  index === 0
                    ? "border-l-2 border-gold-400/40 pl-4 text-base font-medium text-dark-700 sm:text-lg"
                    : "text-sm leading-relaxed text-cream-500 sm:text-[0.9375rem]"
                }
              >
                {paragraf}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* B) Hasil Analisis Kepuasan, kanvas cream-100 */}
      <section className="relative overflow-hidden bg-cream-100 px-5 py-16 md:px-8 lg:px-16 lg:py-24">
        <div className="pointer-events-none absolute top-1/2 right-0 z-0 hidden h-72 w-72 translate-x-1/3 -translate-y-1/2 text-gold-500/15 lg:block xl:h-96 xl:w-96">
          <ScrollDrift rotate={-90} y={80} className="h-full w-full">
            <Ornamen name="mandala-lotus" className="h-full w-full" />
          </ScrollDrift>
        </div>

        <div className="relative mx-auto max-w-6xl">
          <SectionRule ornament="divider-horizontal-2" label={dict.hasilLabel} />
          <h2 className="mt-6 max-w-2xl font-display text-display text-dark-900">{dict.hasilHeading}</h2>
          <p className="mt-4 flex items-center gap-2 text-sm text-cream-500">
            <Users size={14} strokeWidth={2} aria-hidden="true" />
            {dict.hasilIntro(jumlahResponden, periodeSurvei)}
          </p>

          <div className="mt-12 grid items-start gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
            <RevealOnView variant="fade-up">
              <div className="rounded-[4px] border border-cream-200 bg-cream-50 p-8">
                <span className="inline-flex size-11 items-center justify-center rounded-full bg-dark-900 text-gold-400">
                  <Gauge size={20} strokeWidth={2} aria-hidden="true" />
                </span>
                <p className="mt-5 text-xs font-semibold tracking-wide text-gold-600 uppercase">
                  {dict.csiLabel}
                </p>
                <p className="mt-2 font-display text-5xl text-dark-900 sm:text-6xl">
                  {formatNumber(csiPercent, locale)}
                  <span className="text-3xl sm:text-4xl">%</span>
                </p>
                <p className="mt-2 text-sm font-semibold text-dark-700">{csiKategori}</p>
                <p className="mt-5 border-t border-cream-200 pt-4 text-xs text-cream-500">
                  {dict.csiRataRataLabel}: {formatNumber(csiRataRata, locale)}/5
                </p>
              </div>
            </RevealOnView>

            <RevealOnView variant="fade-up" delayMs={80}>
              <h3 className="font-display text-title text-dark-900">{dict.skorPerAspekHeading}</h3>
              <div className="mt-8">
                <AspekKepuasanChart
                  aspekList={aspekKepuasanList}
                  locale={locale}
                  skorMaksLabel={dict.skorMaksLabel}
                />
              </div>
            </RevealOnView>
          </div>

          <RevealOnView variant="fade-up" delayMs={120} className="mt-14 border-t border-cream-200 pt-10">
            <p className="text-xs font-semibold tracking-wide text-gold-600 uppercase">
              {dict.metodologiLabel}
            </p>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-cream-500">{csiCatatanInterval}</p>

            <div className="mt-8 grid max-w-3xl gap-x-12 gap-y-8 sm:grid-cols-2">
              <div>
                <p className="text-sm font-semibold text-dark-900">{dict.skorKategoriHeading}</p>
                <ul className="mt-3 space-y-2">
                  {skorKategoriRanges.map((r) => (
                    <li
                      key={r.rentang}
                      className="flex items-baseline justify-between gap-4 border-b border-cream-200 pb-2"
                    >
                      <span className="text-xs text-cream-500">{r.rentang}</span>
                      <span className="text-right text-xs font-medium text-dark-700">{r.kategori}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-sm font-semibold text-dark-900">{dict.csiKategoriHeading}</p>
                <ul className="mt-3 space-y-2">
                  {csiKategoriRanges.map((r) => (
                    <li
                      key={r.rentang}
                      className="flex items-baseline justify-between gap-4 border-b border-cream-200 pb-2"
                    >
                      <span className="text-xs text-cream-500">{r.rentang}</span>
                      <span className="text-right text-xs font-medium text-dark-700">{r.kategori}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </RevealOnView>
        </div>
      </section>

      {/* C) Evaluasi Wisatawan: yang disukai & perlu ditingkatkan, kanvas
      cream, kolom simetris karena keduanya sengaja dibaca berdampingan
      sebagai satu perbandingan, bukan hierarki asimetris biasa */}
      <section className="relative overflow-hidden bg-cream-50 px-5 py-16 md:px-8 lg:px-16 lg:py-24">
        <div className="pointer-events-none absolute top-10 left-0 z-0 hidden h-32 w-8 -translate-x-2 text-gold-400/20 lg:block">
          <ScrollDrift y={50} className="h-full w-full">
            <Ornamen name="lines-vertical" className="h-full w-full" />
          </ScrollDrift>
        </div>

        <div className="relative mx-auto max-w-6xl">
          <SectionRule ornament="divider-horizontal" label={dict.evaluasiLabel} />

          <div className="mt-10 grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className="flex items-center gap-2.5 font-display text-title text-dark-900">
                <Heart size={20} strokeWidth={2} className="text-gold-600" aria-hidden="true" />
                {dict.disukaiHeading}
              </h2>
              <ul className="mt-6 space-y-6">
                {aspekDisukaiList.map((aspek, index) => (
                  <RevealOnView key={aspek.id} variant="fade-up" delayMs={index * 60}>
                    <li className="border-b border-cream-200 pb-6 last:border-0 last:pb-0">
                      <p className="font-semibold text-dark-900">{aspek.judul}</p>
                      <p className="mt-1.5 text-sm leading-relaxed text-cream-500">{aspek.deskripsi}</p>
                    </li>
                  </RevealOnView>
                ))}
              </ul>
            </div>

            <div className="lg:border-l lg:border-cream-200 lg:pl-16">
              <h2 className="flex items-center gap-2.5 font-display text-title text-dark-900">
                <Wrench size={20} strokeWidth={2} className="text-gold-600" aria-hidden="true" />
                {dict.ditingkatkanHeading}
              </h2>
              <ul className="mt-6 space-y-6">
                {aspekDitingkatkanList.map((aspek, index) => (
                  <RevealOnView key={aspek.id} variant="fade-up" delayMs={index * 60}>
                    <li className="border-b border-cream-200 pb-6 last:border-0 last:pb-0">
                      <p className="font-semibold text-dark-900">{aspek.judul}</p>
                      <p className="mt-1.5 text-sm leading-relaxed text-cream-500">{aspek.deskripsi}</p>
                    </li>
                  </RevealOnView>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* D) Insight, kanvas cream-100 */}
      <section className="relative overflow-hidden bg-cream-100 px-5 py-16 md:px-8 lg:px-16 lg:py-24">
        <div className="pointer-events-none absolute right-6 bottom-6 z-0 h-16 w-16 text-dark-900/10 lg:h-20 lg:w-20">
          <RevealOnView variant="scale-in" className="h-full w-full">
            <ScrollDrift rotate={40} className="h-full w-full">
              <Ornamen name="mahkota" className="h-full w-full" />
            </ScrollDrift>
          </RevealOnView>
        </div>

        <div className="relative mx-auto max-w-4xl">
          <SectionRule ornament="divider-horizontal-2" label={dict.insightLabel} />

          <RevealOnView variant="fade-up" delayMs={80}>
            <div className="mt-8 flex gap-4 rounded-[4px] border border-gold-400/30 bg-gold-50 px-6 py-6 sm:px-8 sm:py-8">
              <Lightbulb
                className="mt-0.5 size-5 shrink-0 text-gold-600"
                strokeWidth={2}
                aria-hidden="true"
              />
              <div>
                <h2 className="font-display text-title text-dark-900">{dict.insightHeading}</h2>
                <p className="mt-3 text-sm leading-relaxed text-dark-800 sm:text-base">
                  {insightParagraph}
                </p>
              </div>
            </div>
          </RevealOnView>
        </div>
      </section>

      {/* E) Isi Survei, kanvas cream */}
      <section className="relative overflow-hidden bg-cream-50 px-5 py-16 md:px-8 lg:px-16 lg:py-24">
        <div className="relative mx-auto max-w-6xl">
          <SectionRule ornament="divider-horizontal" label={dict.formLabel} />
          <h2 className="mt-6 max-w-xl font-display text-display text-dark-900">{dict.formHeading}</h2>
          <p className="mt-4 max-w-2xl text-cream-500">{dict.formParagraph}</p>

          <RevealOnView variant="fade-up" delayMs={80}>
            <div className="mt-10 flex flex-col items-start gap-6 rounded-[4px] border border-cream-200 bg-cream-100/60 p-8 shadow-sm sm:flex-row sm:items-center sm:justify-between lg:p-10">
              <span className="inline-flex size-14 shrink-0 items-center justify-center rounded-full bg-dark-900 text-gold-400">
                <ClipboardCheck size={24} strokeWidth={2} aria-hidden="true" />
              </span>
              <Button
                href={googleFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                size="lg"
                iconRight={<ExternalLink className="size-4" aria-hidden="true" />}
                className="w-full shrink-0 sm:w-auto"
              >
                {dict.formButton}
              </Button>
            </div>
          </RevealOnView>
        </div>
      </section>

      {/* F) CTA, kanvas cream-100 */}
      <section className="relative overflow-hidden bg-cream-100 px-5 py-24 text-center md:px-8 lg:px-16">
        <div className="pointer-events-none absolute top-1/2 left-1/2 z-0 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 text-gold-500/10">
          <ScrollDrift rotate={100} scale={0.2} className="h-full w-full">
            <Ornamen name="mandala-simple" className="h-full w-full" />
          </ScrollDrift>
        </div>

        <div className="relative mx-auto max-w-2xl">
          <SectionRule ornament="divider-horizontal-wide" className="mx-auto justify-center" />
          <h2 className="mt-8 font-display text-display text-dark-900">{dict.ctaHeading}</h2>
          <p className="mt-4 text-lg text-cream-500">{dict.ctaParagraph}</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button href={localizedPath("/destinasi", locale)} variant="primary" size="lg">
              {fullDict.common.ctaJelajahiDestinasi}
            </Button>
            <Button href={localizedPath("/peta", locale)} variant="secondary" size="lg">
              {fullDict.common.ctaBukaPetaKawasan}
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
