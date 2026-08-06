import type { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { CountUp } from "@/components/ui/CountUp";
import { ImageWithLoader } from "@/components/ui/ImageWithLoader";
import { Ornamen } from "@/components/ui/Ornamen";
import { ParallaxImage } from "@/components/ui/ParallaxImage";
import type { RevealVariant } from "@/components/ui/RevealOnView";
import { RevealOnView } from "@/components/ui/RevealOnView";
import { ScrollDrift } from "@/components/ui/ScrollDrift";
import { SectionRule } from "@/components/ui/SectionRule";
import { getDictionary } from "@/dictionaries";
import type { Desa } from "@/data/desa";
import {
  DESTINASI_PHOTOS,
  DESTINASI_PHOTOS_SECONDARY,
  GUMITIR_PHOTO,
  HERO_PHOTO,
  KOMODITAS_PHOTOS,
} from "@/lib/legacyPhotos";
import { localizedPath, toLocale } from "@/lib/i18n";
import { generatePageMetadata } from "@/lib/metadata";
import { organizationSchema, websiteSchema } from "@/lib/schema";
import { cn } from "@/lib/utils";
import { localizedDesaList } from "@/translations/desa.en";
import { localizedDestinasiList } from "@/translations/destinasi.en";

type StatPart = { type: "number"; value: number } | { type: "text"; value: string };

interface Stat {
  parts: StatPart[];
  suffix: string;
  label: string;
}

const STAT_VARIANTS: RevealVariant[] = ["fade-up", "slide-left", "scale-in", "slide-right"];

function formatKetinggian(desa: Desa, suffix: string): string {
  const { minMdpl, maxMdpl } = desa.ketinggian;
  return minMdpl === maxMdpl ? `${minMdpl} ${suffix}` : `${minMdpl}-${maxMdpl} ${suffix}`;
}

interface HomeProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: HomeProps): Promise<Metadata> {
  const locale = toLocale((await params).locale);
  const dict = getDictionary(locale);

  return generatePageMetadata({
    title: dict.home.h1Line1 + " " + dict.home.h1Line2 + " " + dict.home.h1Line3,
    description:
      locale === "en"
        ? "Explore Pelaga and Belok/Sidan tourism villages in Kecamatan Petang, Badung Regency, Bali: waterfalls, coffee and citrus farms, marigold fields, and highland trekking trails."
        : "Jelajahi Desa Wisata Pelaga dan Belok/Sidan di Kecamatan Petang, Kabupaten Badung, Bali: air terjun, kebun kopi dan jeruk, ladang bunga gumitir, hingga jalur trekking dataran tinggi.",
    path: "/",
    locale,
    useDefaultOgImage: false,
  });
}

export default async function Home({ params }: HomeProps) {
  const locale = toLocale((await params).locale);
  const dict = getDictionary(locale);
  const desaList = localizedDesaList(locale);
  const destinasiList = localizedDestinasiList(locale);
  const [pelaga, belokSidan] = desaList;
  const joinWord = locale === "en" ? " and " : " dan ";
  const pelagaKomoditas = pelaga.komoditasUnggulan.slice(0, 2).join(joinWord).toLowerCase();

  const stats: Stat[] = [
    {
      parts: [
        { type: "number", value: pelaga.ketinggian.minMdpl },
        { type: "text", value: "–" },
        { type: "number", value: pelaga.ketinggian.maxMdpl },
      ],
      suffix: dict.home.statSuffixMdpl,
      label: dict.home.statLabelKetinggian(pelaga.nama),
    },
    {
      parts: [{ type: "number", value: pelaga.jarakDariDenpasarKm }],
      suffix: dict.home.statSuffixKmDariDenpasar,
      label: pelaga.nama,
    },
    {
      parts: [{ type: "number", value: belokSidan.ketinggian.minMdpl }],
      suffix: dict.home.statSuffixMdpl,
      label: belokSidan.nama,
    },
    {
      parts: [{ type: "number", value: desaList.length }],
      suffix: dict.home.statSuffixDesaWisata,
      label: dict.home.statLabelKecamatanPetang,
    },
  ];

  // Diurutkan berdasarkan jumlah highlight; jika seri, destinasi yang sudah
  // punya foto asli (lihat lib/legacyPhotos.ts) diprioritaskan.
  // "air-terjun-tukad-bangkung" sengaja dikecualikan dari featured homepage —
  // digantikan "jembatan-tukad-bangkung" yang mencakup tema serupa (lembah)
  // plus kuliner ber-view di sekitarnya. Foto air terjunnya tetap tampil di
  // halaman destinasinya sendiri.
  const featuredDestinasi = [...destinasiList]
    .filter((d) => d.slug !== "air-terjun-tukad-bangkung")
    .sort((a, b) => {
      const highlightDiff = b.highlight.length - a.highlight.length;
      if (highlightDiff !== 0) return highlightDiff;
      const aHasPhoto = DESTINASI_PHOTOS[a.slug] ? 1 : 0;
      const bHasPhoto = DESTINASI_PHOTOS[b.slug] ? 1 : 0;
      return bHasPhoto - aHasPhoto;
    })
    .slice(0, 3);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema(locale)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema(locale)) }}
      />

      {/* A) Hero — satu-satunya momen dark full-bleed yang disengaja */}
      <section className="relative -mt-18 flex min-h-screen flex-col justify-center overflow-hidden bg-dark-900 px-5 py-20 md:px-8 lg:px-16">
        <ParallaxImage
          src={HERO_PHOTO.src}
          alt={HERO_PHOTO.alt}
          intensity={60}
          tone="dark"
          eager
          className="absolute inset-0 z-0"
        />
        <div className="absolute inset-0 z-[1] bg-dark-900/50 mix-blend-multiply" />
        <div className="absolute inset-0 z-[1] bg-gradient-to-r from-dark-900 via-dark-900/75 to-dark-900/20" />

        <div className="pointer-events-none absolute top-32 right-8 z-[2] hidden h-40 w-40 text-gold-400/40 lg:block xl:right-16 xl:h-52 xl:w-52">
          <ScrollDrift rotate={55} y={60} className="h-full w-full">
            <Ornamen name="crown" className="h-full w-full" />
          </ScrollDrift>
        </div>
        <div className="pointer-events-none absolute bottom-16 left-8 z-[2] hidden h-28 w-28 text-cream-50/20 lg:block xl:left-16 xl:h-36 xl:w-36">
          <ScrollDrift rotate={-40} y={40} scale={0.15} className="h-full w-full">
            <Ornamen name="mahkota" className="h-full w-full" />
          </ScrollDrift>
        </div>

        <div className="relative z-10 max-w-2xl">
          <p className="text-caption font-semibold tracking-[0.3em] text-gold-400 uppercase">
            {dict.home.eyebrow}
          </p>
          <h1 className="mt-6 font-display leading-[0.95] font-bold text-cream-50">
            <span className="block text-5xl sm:text-6xl lg:text-7xl">{dict.home.h1Line1}</span>
            <span className="block text-5xl sm:text-6xl lg:text-7xl">{dict.home.h1Line2}</span>
            <span className="block text-6xl sm:text-7xl lg:text-colossal">
              {dict.home.h1Line3}
            </span>
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-cream-200">
            {dict.home.paragraph(
              pelaga.nama,
              pelagaKomoditas,
              pelaga.ketinggian.minMdpl,
              belokSidan.nama,
              belokSidan.ketinggian.minMdpl,
            )}
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Button href={localizedPath("/destinasi", locale)} variant="primary" size="lg">
              {dict.home.ctaJelajahi}
            </Button>
            <Button
              href={localizedPath("/peta", locale)}
              variant="ghost"
              size="lg"
              className="!border !border-cream-50 !text-cream-50 hover:!bg-cream-50/10"
            >
              {dict.home.ctaPeta}
            </Button>
          </div>
        </div>
      </section>

      {/* B) Stats/intro — kanvas cream */}
      <section className="relative overflow-hidden bg-cream-50 px-5 py-24 md:px-8 lg:px-16">
        <div className="pointer-events-none absolute top-1/2 right-0 z-0 hidden h-72 w-72 -translate-y-1/2 translate-x-1/4 text-gold-500/15 lg:block xl:h-96 xl:w-96">
          <ScrollDrift rotate={-90} y={80} className="h-full w-full">
            <Ornamen name="mandala-lotus" className="h-full w-full" />
          </ScrollDrift>
        </div>

        <div className="relative mx-auto max-w-6xl">
          <SectionRule ornament="divider-horizontal" label={dict.home.statsCorridorLabel} />

          <div className="relative mt-8 grid gap-x-12 gap-y-16 lg:grid-cols-[1fr_2fr] lg:items-start">
            <div className="pointer-events-none absolute inset-y-0 left-1/3 z-0 hidden w-4 -translate-x-1/2 text-gold-400/25 lg:block">
              <ScrollDrift y={30} className="h-full w-full">
                <Ornamen name="divider-vertical" className="h-full w-full" />
              </ScrollDrift>
            </div>
            <p className="relative font-display text-3xl leading-snug text-dark-900 sm:text-4xl lg:text-title">
              {dict.home.statsHeadline(pelaga.nama, belokSidan.nama)}
            </p>

            <div className="relative grid grid-cols-1 gap-10 sm:grid-cols-2 lg:gap-12">
              {stats.map((stat, index) => (
                <RevealOnView
                  key={stat.label}
                  variant={STAT_VARIANTS[index % STAT_VARIANTS.length]}
                  delayMs={index * 100}
                >
                  <p className="font-display text-5xl text-dark-900 sm:text-6xl lg:text-display">
                    {stat.parts.map((part, partIndex) =>
                      part.type === "number" ? (
                        <CountUp
                          key={partIndex}
                          value={part.value}
                          locale={locale}
                          className="tabular-nums"
                        />
                      ) : (
                        <span key={partIndex}>{part.value}</span>
                      ),
                    )}
                    <span className="ml-2 font-sans text-lg font-normal text-cream-500">
                      {stat.suffix}
                    </span>
                  </p>
                  <p className="mt-2 text-caption text-cream-500 uppercase tracking-wide">
                    {stat.label}
                  </p>
                  <SectionRule ornament="divider-horizontal" className="mt-3" />
                </RevealOnView>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* C) Featured destinasi — spread asimetris, satu-satunya aksen red di situs */}
      <section className="relative overflow-hidden bg-cream-100 px-5 py-24 md:px-8 lg:px-16">
        <div className="pointer-events-none absolute top-1/2 left-0 z-0 hidden h-72 w-72 -translate-x-1/3 -translate-y-1/2 text-gold-500/15 lg:block xl:h-96 xl:w-96">
          <ScrollDrift rotate={90} y={80} className="h-full w-full">
            <Ornamen name="mandala-lotus" className="h-full w-full" />
          </ScrollDrift>
        </div>
        <div className="pointer-events-none absolute top-1/2 right-0 z-0 hidden h-72 w-72 translate-x-1/3 -translate-y-1/2 text-gold-500/15 lg:block xl:h-96 xl:w-96">
          <ScrollDrift rotate={-90} y={80} className="h-full w-full">
            <Ornamen name="mandala-lotus" className="h-full w-full" />
          </ScrollDrift>
        </div>

        <div className="relative mx-auto max-w-6xl">
          <h2 className="font-display text-display text-dark-900">
            {dict.home.featuredHeading}
          </h2>

          <div className="mt-16">
            {featuredDestinasi.map((destinasi, index) => {
              const isReversed = index % 2 === 1;
              const foto = DESTINASI_PHOTOS[destinasi.slug];
              const fotoDetail = DESTINASI_PHOTOS_SECONDARY[destinasi.slug];
              const ordinal = String(index + 1).padStart(2, "0");

              return (
                <RevealOnView
                  key={destinasi.id}
                  variant="fade-up"
                  delayMs={index * 100}
                  className={index > 0 ? "mt-20 lg:mt-32" : ""}
                >
                  <Link
                    href={localizedPath(`/destinasi/${destinasi.desa}/${destinasi.slug}`, locale)}
                    className={cn(
                      "group relative grid gap-8 lg:items-center",
                      isReversed ? "lg:grid-cols-[1fr_2fr]" : "lg:grid-cols-[2fr_1fr]",
                    )}
                  >
                    <div
                      className={cn(
                        "relative aspect-[4/3] overflow-hidden rounded-[4px]",
                        isReversed && "lg:order-2",
                      )}
                    >
                      {foto && (
                        <ImageWithLoader
                          src={foto.src}
                          alt={foto.alt}
                          fill
                          sizes="(min-width: 1024px) 60vw, 100vw"
                          style={
                            foto.objectPosition
                              ? { objectPosition: foto.objectPosition }
                              : undefined
                          }
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      )}
                      {fotoDetail && (
                        <div className="absolute -right-6 -bottom-6 hidden h-28 w-36 overflow-hidden rounded-[4px] border-4 border-cream-100 shadow-lg lg:block">
                          <ImageWithLoader
                            src={fotoDetail.src}
                            alt={fotoDetail.alt}
                            fill
                            sizes="144px"
                            className="object-cover"
                          />
                        </div>
                      )}
                    </div>

                    <div className={cn("relative", isReversed && "lg:order-1")}>
                      <div
                        aria-hidden="true"
                        className={cn(
                          "pointer-events-none absolute -top-6 z-0 select-none sm:-top-10",
                          isReversed ? "-right-2 lg:right-0" : "-left-2 lg:left-0",
                        )}
                      >
                        <span className="block text-6xl leading-none font-bold text-red-500/90 sm:text-8xl lg:text-colossal">
                          {ordinal}
                        </span>
                      </div>
                      <div className="relative z-10">
                        <Badge kategori={destinasi.kategori} locale={locale} />
                        <h3 className="mt-4 font-display text-title text-dark-900">
                          {destinasi.nama}
                        </h3>
                        <p className="mt-3 max-w-md text-sm leading-relaxed text-cream-500">
                          {destinasi.deskripsi}
                        </p>
                        <span className="mt-6 inline-flex items-center gap-2">
                          <span className="text-sm font-semibold text-dark-900 underline decoration-gold-400 decoration-2 underline-offset-4">
                            {dict.common.bacaSelengkapnya}
                          </span>
                          <span className="h-4 w-4 text-gold-500 transition-transform duration-500 ease-out group-hover:rotate-90 group-hover:scale-125">
                            <Ornamen name="corner-accent" className="h-full w-full" />
                          </span>
                        </span>
                      </div>
                    </div>
                  </Link>
                </RevealOnView>
              );
            })}
          </div>
        </div>
      </section>

      {/* D) Dua Desa — kanvas cream, panel asimetris */}
      <section className="relative overflow-hidden bg-cream-100 px-5 py-24 md:px-8 lg:px-16">
        <div className="pointer-events-none absolute top-1/2 left-1/2 z-0 hidden h-[32rem] w-[32rem] -translate-x-1/2 -translate-y-1/2 text-dark-900/4 lg:block">
          <ScrollDrift scale={0.12} rotate={15} className="h-full w-full">
            <Ornamen name="barong-complex" className="h-full w-full" />
          </ScrollDrift>
        </div>
        <div className="pointer-events-none absolute top-0 left-0 h-32 w-32 -translate-x-6 -translate-y-6 text-dark-900/10">
          <RevealOnView variant="fade-float" className="h-full w-full">
            <ScrollDrift rotate={-70} className="h-full w-full">
              <Ornamen name="corner-accent" className="h-full w-full" />
            </ScrollDrift>
          </RevealOnView>
        </div>
        <div className="pointer-events-none absolute right-0 bottom-0 h-32 w-32 translate-x-6 translate-y-6 rotate-180 text-dark-900/10">
          <RevealOnView variant="slide-left" delayMs={150} className="h-full w-full">
            <ScrollDrift rotate={70} className="h-full w-full">
              <Ornamen name="corner-accent" className="h-full w-full" />
            </ScrollDrift>
          </RevealOnView>
        </div>

        <div className="relative mx-auto max-w-6xl">
          <h2 className="text-center font-display text-display text-dark-900">
            {dict.home.duaWajahHeading}
          </h2>

          <div className="relative mt-16 grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-12">
            <div className="pointer-events-none absolute inset-y-0 left-1/2 hidden -translate-x-1/2 lg:block">
              <div className="h-full w-px bg-gold-400/30" />
              <div className="absolute top-1/2 left-1/2 h-16 w-4 -translate-x-1/2 -translate-y-1/2 text-gold-400/60">
                <Ornamen name="floral-vertical" className="h-full w-full" />
              </div>
            </div>

            {desaList.map((desa, index) => {
              const isBelokSidan = desa.slug === "belok-sidan";
              const fotoPanel = isBelokSidan ? GUMITIR_PHOTO : KOMODITAS_PHOTOS.Kopi;

              return (
                <RevealOnView key={desa.slug} variant="fade-up" delayMs={index * 100}>
                  {fotoPanel && (
                    <div className="relative mb-6 h-48 w-full overflow-hidden rounded-[4px]">
                      <ParallaxImage
                        src={fotoPanel.src}
                        alt={fotoPanel.alt}
                        intensity={20}
                        sizes="(min-width: 1024px) 50vw, 100vw"
                        className="absolute inset-0"
                      />
                      <div className="absolute inset-0 bg-dark-900/25 mix-blend-multiply" />
                    </div>
                  )}

                  <h3 className="font-display text-display text-dark-900">
                    {desa.nama}
                  </h3>
                  <div className="mt-6 flex gap-8">
                    <div>
                      <p className="text-caption text-cream-500 uppercase tracking-wide">
                        {dict.home.ketinggianLabel}
                      </p>
                      <p className="mt-1 font-display text-lg text-dark-800">
                        {formatKetinggian(desa, dict.home.statSuffixMdpl)}
                      </p>
                    </div>
                    <div>
                      <p className="text-caption text-cream-500 uppercase tracking-wide">
                        {dict.home.dariUbudLabel}
                      </p>
                      <p className="mt-1 font-display text-lg text-dark-800">
                        {desa.jarakDariUbudKm} km
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-4">
                    {desa.komoditasUnggulan.map((komoditas) => (
                      <span
                        key={komoditas}
                        className="border-b border-gold-400/40 pb-0.5 text-xs font-semibold tracking-wide text-dark-700 uppercase"
                      >
                        {komoditas}
                      </span>
                    ))}
                  </div>

                  <Link
                    href={localizedPath(`/desa/${desa.slug}`, locale)}
                    className="mt-8 inline-block text-sm font-semibold text-dark-900 underline decoration-gold-400 decoration-2 underline-offset-4 transition-colors hover:text-gold-600"
                  >
                    {dict.home.jelajahiDesa(desa.nama)}
                  </Link>
                </RevealOnView>
              );
            })}
          </div>
        </div>
      </section>

      {/* E) CTA — kanvas cream, gold hanya sebagai garis & tombol */}
      <section className="relative overflow-hidden bg-cream-50 px-5 py-24 text-center md:px-8 lg:px-16">
        <div className="pointer-events-none absolute top-1/2 left-1/2 z-0 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 text-gold-500/10">
          <ScrollDrift rotate={100} scale={0.2} className="h-full w-full">
            <Ornamen name="mandala-simple" className="h-full w-full" />
          </ScrollDrift>
        </div>

        <div className="relative mx-auto max-w-2xl">
          <div className="pointer-events-none absolute top-1/2 -left-16 z-0 hidden h-20 w-4 -translate-y-1/2 text-gold-400/25 lg:block">
            <ScrollDrift x={-15} y={15} className="h-full w-full">
              <Ornamen name="lines-vertical" className="h-full w-full" />
            </ScrollDrift>
          </div>
          <div className="pointer-events-none absolute top-1/2 -right-16 z-0 hidden h-20 w-4 -translate-y-1/2 text-gold-400/25 lg:block">
            <ScrollDrift x={15} y={-15} className="h-full w-full">
              <Ornamen name="lines-vertical" className="h-full w-full" />
            </ScrollDrift>
          </div>
          <ScrollDrift x={-70} className="mx-auto w-fit">
            <SectionRule ornament="divider-horizontal" className="mx-auto justify-center" />
          </ScrollDrift>
          <h2 className="mt-8 font-display text-display text-dark-900">
            {dict.home.ctaHeading}
          </h2>
          <p className="mt-4 text-lg text-cream-500">
            {dict.home.ctaParagraph(
              destinasiList.length,
              pelaga.nama,
              belokSidan.nama,
              belokSidan.ketinggian.minMdpl,
            )}
          </p>
          <div className="mt-8 flex justify-center">
            <Button href={localizedPath("/destinasi", locale)} variant="primary" size="lg">
              {dict.home.ctaButton}
            </Button>
          </div>
          <ScrollDrift x={70} className="mx-auto mt-10 w-fit">
            <SectionRule ornament="divider-horizontal" className="mx-auto justify-center" />
          </ScrollDrift>
        </div>
      </section>
    </>
  );
}
