import { Download, Hourglass, Landmark } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { ImageWithLoader } from "@/components/ui/ImageWithLoader";
import { Ornamen } from "@/components/ui/Ornamen";
import { ParallaxImage } from "@/components/ui/ParallaxImage";
import { RevealOnView } from "@/components/ui/RevealOnView";
import { ScrollDrift } from "@/components/ui/ScrollDrift";
import { SectionRule } from "@/components/ui/SectionRule";
import { getDictionary } from "@/dictionaries";
import { DESTINASI_PHOTOS } from "@/lib/legacyPhotos";
import { localizedPath, toLocale } from "@/lib/i18n";
import { generatePageMetadata } from "@/lib/metadata";
import { videoObjectSchema } from "@/lib/schema";
import {
  localizedJejakSuciIntro,
  localizedJejakSuciList,
  localizedJejakSuciPenutup,
  localizedProgramMendatangList,
  localizedVideoEtnografiList,
} from "@/translations/budaya.en";

interface BudayaPageProps {
  params: Promise<{ locale: string }>;
}

// Dokumen sumber, semua di-hosting di Google Drive.
const PARIWISASTRA_URL =
  "https://drive.google.com/file/d/18he0-FaC8Gjxg9a_Ll9WU8wDKwcrO31d/view?usp=drive_link";

const PROGRAM_ICON: Record<string, LucideIcon> = {};

export async function generateMetadata({ params }: BudayaPageProps): Promise<Metadata> {
  const locale = toLocale((await params).locale);
  const dict = getDictionary(locale);

  return generatePageMetadata({
    title: dict.budaya.h1,
    description:
      locale === "en"
        ? "The living culture of Pelaga and Belok/Sidan: myths and rituals at four sacred sites, and the Tilem and Purnama ceremonies passed down through generations."
        : "Budaya yang hidup di Pelaga dan Belok/Sidan: mitos dan ritual di empat situs suci, serta upacara Tilem dan Purnama yang terus diwariskan.",
    path: "/budaya",
    locale,
  });
}

export default async function BudayaPage({ params }: BudayaPageProps) {
  const locale = toLocale((await params).locale);
  const fullDict = getDictionary(locale);
  const dict = fullDict.budaya;
  const jejakSuciIntro = localizedJejakSuciIntro(locale);
  const jejakSuciList = localizedJejakSuciList(locale);
  const jejakSuciPenutup = localizedJejakSuciPenutup(locale);
  const videoEtnografiList = localizedVideoEtnografiList(locale);
  const [videoNapasTradisiBali, videoSidanStrolling, videoBarongSidan] = videoEtnografiList;
  const programMendatangList = localizedProgramMendatangList(locale);

  return (
    <>
      {videoEtnografiList.map((video) => (
        <script
          key={video.id}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(videoObjectSchema(video, locale)),
          }}
        />
      ))}

      {/* A) Hero, satu-satunya momen dark full-bleed di halaman ini, lihat
      pengecualian Hero di CLAUDE.md. Navbar.tsx sudah diberi tahu untuk
      transparan di /budaya juga (isHeroPage), sama seperti homepage. */}
      <section className="relative -mt-18 flex min-h-screen flex-col justify-center overflow-hidden bg-dark-900 px-5 py-24 md:px-8 lg:px-16">
        <ParallaxImage
          src="/images/legacy/foto-objek-wisata/pura-puncak-mangu.jpeg"
          alt="Tangga batu berlumut menuju Pura Panataran Agung Pucak Mangu, diselimuti kabut dan pepohonan tropis"
          intensity={50}
          tone="dark"
          className="absolute inset-0 z-0"
        />
        <div className="absolute inset-0 z-[1] bg-dark-900/55 mix-blend-multiply" />
        <div className="absolute inset-0 z-[1] bg-gradient-to-r from-dark-900 via-dark-900/70 to-dark-900/20" />

        <div className="pointer-events-none absolute top-28 right-8 z-[2] hidden h-40 w-40 text-gold-400/40 lg:block xl:right-16 xl:h-52 xl:w-52">
          <ScrollDrift rotate={35} y={50} className="h-full w-full">
            <Ornamen name="mahkota" className="h-full w-full" />
          </ScrollDrift>
        </div>
        <div className="pointer-events-none absolute bottom-16 left-8 z-[2] hidden h-28 w-28 text-cream-50/20 lg:block xl:left-16 xl:h-36 xl:w-36">
          <ScrollDrift rotate={-30} y={40} scale={0.15} className="h-full w-full">
            <Ornamen name="barong-face" className="h-full w-full" />
          </ScrollDrift>
        </div>

        <div className="relative z-10 max-w-2xl">
          <p className="text-caption font-semibold tracking-[0.3em] text-gold-400 uppercase">
            {dict.eyebrow}
          </p>
          <h1 className="mt-6 font-display text-5xl leading-[0.95] font-bold text-cream-50 sm:text-6xl lg:text-7xl">
            {dict.h1}
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-cream-200">{dict.intro}</p>

          <div className="mt-8">
            <Button href="#jejak-suci" variant="primary" size="lg">
              {dict.heroCta}
            </Button>
          </div>
        </div>
      </section>

      {/* B) Jejak Suci: empat pura/situs suci di Pelaga, kanvas cream-100 */}
      <section
        id="jejak-suci"
        className="relative overflow-hidden bg-cream-100 px-5 py-16 md:px-8 lg:px-16 lg:py-24"
      >
        <div className="pointer-events-none absolute top-1/3 right-0 z-0 hidden h-72 w-72 translate-x-1/3 text-dark-900/5 lg:block xl:h-96 xl:w-96">
          <ScrollDrift rotate={-30} y={80} scale={0.1} className="h-full w-full">
            <Ornamen name="barong-complex" className="h-full w-full" />
          </ScrollDrift>
        </div>
        <div className="pointer-events-none absolute top-10 left-0 z-0 hidden h-32 w-8 -translate-x-2 text-gold-400/20 lg:block">
          <ScrollDrift y={50} className="h-full w-full">
            <Ornamen name="lines-vertical" className="h-full w-full" />
          </ScrollDrift>
        </div>

        <div className="relative mx-auto max-w-6xl">
          <SectionRule ornament="divider-horizontal-wide" label={dict.jejakSuciLabel} />
          <h2 className="mt-6 max-w-2xl font-display text-display text-dark-900">
            {dict.jejakSuciHeading}
          </h2>
          <div className="mt-6 max-w-2xl space-y-4">
            {jejakSuciIntro.map((paragraf, index) => (
              <p
                key={index}
                className={
                  index === 0
                    ? "border-l-2 border-gold-400/40 pl-4 text-base font-medium text-dark-700 sm:text-lg text-justify"
                    : "text-sm leading-relaxed text-cream-500 text-justify"
                }
              >
                {paragraf}
              </p>
            ))}
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {jejakSuciList.map((situs, index) => {
              // Situs tanpa destinasiSlug (belum terdokumentasi di data/destinasi.ts)
              // pakai id-nya sendiri sebagai key foto — lihat lib/legacyPhotos.ts.
              const foto = DESTINASI_PHOTOS[situs.destinasiSlug ?? situs.id];
              return (
                <RevealOnView key={situs.id} variant="fade-up" delayMs={index * 70}>
                  <article className="flex h-full flex-col overflow-hidden rounded-[4px] border border-cream-200 bg-cream-50 shadow-sm">
                    <div className="relative aspect-[16/10]">
                      {foto ? (
                        <ImageWithLoader
                          src={foto.src}
                          alt={foto.alt}
                          fill
                          sizes="(min-width: 640px) 50vw, 100vw"
                          style={foto.objectPosition ? { objectPosition: foto.objectPosition } : undefined}
                          className="object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-dark-700 to-dark-900">
                          <Landmark className="size-12 text-cream-50/70" strokeWidth={1.5} aria-hidden="true" />
                        </div>
                      )}
                    </div>
                    <div className="flex flex-1 flex-col p-6 lg:p-7">
                      <h3 className="font-display text-lg text-dark-900">{situs.nama}</h3>
                      <p className="mt-1 text-xs font-semibold tracking-wide text-gold-600 uppercase">
                        {situs.judul}
                      </p>
                      <div className="mt-4 space-y-3">
                        {situs.paragraf.map((paragraf, paragrafIndex) => (
                          <p
                            key={paragrafIndex}
                            className="text-sm leading-relaxed text-cream-500 text-justify"
                          >
                            {paragraf}
                          </p>
                        ))}
                      </div>
                      {situs.destinasiSlug && (
                        <Link
                          href={localizedPath(`/destinasi/pelaga/${situs.destinasiSlug}`, locale)}
                          className="mt-5 inline-block text-sm font-semibold text-dark-900 underline decoration-gold-400 decoration-2 underline-offset-4"
                        >
                          {fullDict.common.lihatDetail}
                        </Link>
                      )}
                    </div>
                  </article>
                </RevealOnView>
              );
            })}
          </div>

          <div className="mt-14 max-w-3xl border-t border-cream-200 pt-8">
            <p className="text-sm leading-relaxed text-cream-500 text-justify">{jejakSuciPenutup}</p>
            <Button
              href={PARIWISASTRA_URL}
              target="_blank"
              rel="noopener noreferrer"
              variant="ghost"
              size="sm"
              iconLeft={<Download className="size-4" aria-hidden="true" />}
              className="mt-6"
            >
              {dict.unduhDokumenLabel}
            </Button>
          </div>
        </div>
      </section>

      {/* C) Video Etnografi #1 — Napas Tradisi Bali (Desa Adat Bukian), kanvas cream */}
      <section
        id="video-etnografi"
        className="relative overflow-hidden bg-cream-50 px-5 py-16 md:px-8 lg:px-16 lg:py-24"
      >
        <div className="pointer-events-none absolute top-1/4 right-0 z-0 hidden h-72 w-72 translate-x-1/3 text-dark-900/5 lg:block xl:h-96 xl:w-96">
          <ScrollDrift rotate={-20} y={80} scale={0.1} className="h-full w-full">
            <Ornamen name="barong-face" className="h-full w-full" />
          </ScrollDrift>
        </div>

        <div className="relative mx-auto max-w-6xl">
          <SectionRule ornament="divider-horizontal-2" label={dict.videoLabel} />

          <RevealOnView variant="fade-up" delayMs={80} className="mt-10">
            <div className="grid items-center gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
              <div>
                <h2 className="font-display text-display text-dark-900">
                  {videoNapasTradisiBali.judul}
                </h2>
                <div className="mt-4 space-y-4">
                  {videoNapasTradisiBali.paragraf.map((paragraf, paragrafIndex) => (
                    <p
                      key={paragrafIndex}
                      className="text-sm leading-relaxed text-cream-500 text-justify sm:text-base"
                    >
                      {paragraf}
                    </p>
                  ))}
                </div>
              </div>
              <div className="aspect-video overflow-hidden rounded-[4px] border border-cream-200 shadow-lg">
                <iframe
                  className="h-full w-full"
                  src={`https://www.youtube.com/embed/${videoNapasTradisiBali.youtubeId}`}
                  title={videoNapasTradisiBali.judul}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  loading="lazy"
                />
              </div>
            </div>
          </RevealOnView>
        </div>
      </section>

      {/* D) Video Etnografi #2 — Sidan Strolling (Desa Adat Sidan), kanvas
      cream-100, kolom video/teks dibalik dari section sebelumnya supaya
      tidak jadi dua blok identik berurutan */}
      <section className="relative overflow-hidden bg-cream-100 px-5 py-16 md:px-8 lg:px-16 lg:py-24">
        <div className="pointer-events-none absolute top-1/3 left-0 z-0 hidden h-72 w-72 -translate-x-1/3 text-gold-500/15 lg:block xl:h-96 xl:w-96">
          <ScrollDrift rotate={90} y={80} className="h-full w-full">
            <Ornamen name="mandala-lotus" className="h-full w-full" />
          </ScrollDrift>
        </div>

        <div className="relative mx-auto max-w-6xl">
          <SectionRule ornament="divider-horizontal" label={dict.videoLabel} />

          <RevealOnView variant="fade-up" delayMs={80} className="mt-10">
            <div className="grid items-center gap-10 lg:grid-cols-[3fr_2fr] lg:gap-16">
              <div className="aspect-video overflow-hidden rounded-[4px] border border-cream-200 shadow-lg lg:order-1">
                <iframe
                  className="h-full w-full"
                  src={`https://www.youtube.com/embed/${videoSidanStrolling.youtubeId}`}
                  title={videoSidanStrolling.judul}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  loading="lazy"
                />
              </div>
              <div className="lg:order-2">
                <h2 className="font-display text-display text-dark-900">
                  {videoSidanStrolling.judul}
                </h2>
                <div className="mt-4 space-y-4">
                  {videoSidanStrolling.paragraf.map((paragraf, paragrafIndex) => (
                    <p
                      key={paragrafIndex}
                      className="text-sm leading-relaxed text-cream-500 text-justify sm:text-base"
                    >
                      {paragraf}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </RevealOnView>
        </div>
      </section>

      {/* E) Video Etnografi #3 — Mengenal Barong (Desa Adat Sidan), kanvas
      cream, hasil proker sastra lisan Belok/Sidan (Mazaya Syahida
      Yudhianto) — diputar otomatis & loop karena berdurasi pendek */}
      <section className="relative overflow-hidden bg-cream-50 px-5 py-16 md:px-8 lg:px-16 lg:py-24">
        <div className="pointer-events-none absolute top-1/4 right-0 z-0 hidden h-72 w-72 translate-x-1/3 text-dark-900/5 lg:block xl:h-96 xl:w-96">
          <ScrollDrift rotate={20} y={80} scale={0.1} className="h-full w-full">
            <Ornamen name="barong-face" className="h-full w-full" />
          </ScrollDrift>
        </div>

        <div className="relative mx-auto max-w-6xl">
          <SectionRule ornament="divider-horizontal-2" label={dict.videoLabel} />

          <RevealOnView variant="fade-up" delayMs={80} className="mt-10">
            <div className="grid items-start gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
              <div>
                <h2 className="font-display text-display text-dark-900">
                  {videoBarongSidan.judul}
                </h2>
                <div className="mt-4 space-y-4">
                  {videoBarongSidan.paragraf.map((paragraf, paragrafIndex) => (
                    <p
                      key={paragrafIndex}
                      className="text-sm leading-relaxed text-cream-500 text-justify sm:text-base"
                    >
                      {paragraf}
                    </p>
                  ))}
                </div>
              </div>
              {/* Sticky di desktop supaya videonya tetap terlihat selagi
              artikel di kolom sebelah kiri di-scroll; lg:top-28 memberi
              jarak di bawah navbar (h-18) yang sticky. */}
              <div className="lg:sticky lg:top-28">
                <div className="aspect-video overflow-hidden rounded-[4px] border border-cream-200 shadow-lg">
                  <iframe
                    className="h-full w-full"
                    src={`https://www.youtube.com/embed/${videoBarongSidan.youtubeId}?autoplay=1&mute=1&loop=1&playlist=${videoBarongSidan.youtubeId}`}
                    title={videoBarongSidan.judul}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </RevealOnView>
        </div>
      </section>

      {/* F) Segera Hadir, kanvas cream-100 — hanya render kalau ada program
      yang benar-benar masih menunggu rilis */}
      {programMendatangList.length > 0 && (
      <section className="relative overflow-hidden bg-cream-100 px-5 py-16 md:px-8 lg:px-16 lg:py-24">
        <div className="pointer-events-none absolute right-6 bottom-6 z-0 h-16 w-16 text-dark-900/10 lg:h-20 lg:w-20">
          <RevealOnView variant="scale-in" className="h-full w-full">
            <ScrollDrift rotate={40} className="h-full w-full">
              <Ornamen name="mahkota" className="h-full w-full" />
            </ScrollDrift>
          </RevealOnView>
        </div>

        <div className="relative mx-auto max-w-6xl">
          <SectionRule ornament="divider-horizontal-2" label={dict.segeraHadirLabel} />
          <h2 className="mt-6 font-display text-display text-dark-900">
            {dict.segeraHadirHeading}
          </h2>

          <div className="mt-12 max-w-xl">
            {programMendatangList.map((program, index) => {
              const Icon = PROGRAM_ICON[program.id] ?? Hourglass;
              return (
                <RevealOnView key={program.id} variant="fade-up" delayMs={index * 80}>
                  <div className="flex h-full flex-col rounded-[4px] border border-cream-200 bg-cream-100 p-6 lg:p-8">
                    <div className="flex items-start justify-between gap-4">
                      <span className="inline-flex size-11 items-center justify-center rounded-full bg-dark-900 text-gold-400">
                        <Icon size={18} strokeWidth={2} aria-hidden="true" />
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-gold-600/30 bg-gold-50 px-3 py-1 text-caption font-semibold tracking-wide text-gold-600 uppercase">
                        <Hourglass size={12} strokeWidth={2.5} aria-hidden="true" />
                        {dict.segeraHadirBadge}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-lg text-dark-900">{program.judul}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-cream-500">
                      {program.deskripsi}
                    </p>
                    <p className="mt-5 border-t border-cream-200 pt-4 text-xs text-cream-500">
                      <span className="font-semibold tracking-wide text-dark-700 uppercase">
                        {dict.segeraHadirPenanggungJawabLabel}
                      </span>{" "}
                      {program.penanggungJawab}
                    </p>
                  </div>
                </RevealOnView>
              );
            })}
          </div>
        </div>
      </section>
      )}

      {/* G) CTA, kanvas cream-100, menautkan ke /pertanian supaya konten
      kebun yang dipindah dari sini tetap gampang ditemukan */}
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
            <Button href={localizedPath("/panduan", locale)} variant="primary" size="lg">
              {dict.ctaLihatKalenderAcara}
            </Button>
            <Button href={localizedPath("/destinasi", locale)} variant="secondary" size="lg">
              {fullDict.common.ctaJelajahiDestinasi}
            </Button>
            <Button href={localizedPath("/pertanian", locale)} variant="ghost" size="lg">
              {dict.ctaLihatPertanian}
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
