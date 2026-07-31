import type { Metadata } from "next";
import Link from "next/link";
import { Badge, KATEGORI_STYLES } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ImageWithLoader } from "@/components/ui/ImageWithLoader";
import { Ornamen } from "@/components/ui/Ornamen";
import { RevealOnView } from "@/components/ui/RevealOnView";
import { ScrollDrift } from "@/components/ui/ScrollDrift";
import { SectionRule } from "@/components/ui/SectionRule";
import { getDictionary } from "@/dictionaries";
import type { KategoriDestinasi } from "@/data/destinasi";
import {
  DESTINASI_PHOTOS,
  DESTINASI_PHOTOS_SECONDARY,
  GUMITIR_PHOTO,
  HERO_PHOTO,
} from "@/lib/legacyPhotos";
import { localizedPath, toLocale } from "@/lib/i18n";
import { kategoriDestinasiLabel } from "@/lib/labels";
import { generatePageMetadata } from "@/lib/metadata";
import { localizedDesaList } from "@/translations/desa.en";
import { localizedDestinasiList } from "@/translations/destinasi.en";

interface DestinasiIndexPageProps {
  params: Promise<{ locale: string }>;
}

const KATEGORI_ALL: KategoriDestinasi[] = [
  "Alam",
  "Petualangan",
  "Budaya",
  "Religi",
  "Panorama",
  "Agro",
];

function sortDestinasi<T extends { slug: string; highlight: string[] }>(list: T[]): T[] {
  return [...list].sort((a, b) => {
    const highlightDiff = b.highlight.length - a.highlight.length;
    if (highlightDiff !== 0) return highlightDiff;
    const aHasPhoto = DESTINASI_PHOTOS[a.slug] ? 1 : 0;
    const bHasPhoto = DESTINASI_PHOTOS[b.slug] ? 1 : 0;
    return bHasPhoto - aHasPhoto;
  });
}

export async function generateMetadata({ params }: DestinasiIndexPageProps): Promise<Metadata> {
  const locale = toLocale((await params).locale);
  const dict = getDictionary(locale);

  return generatePageMetadata({
    title: dict.destinasiIndex.h1,
    description:
      locale === "en"
        ? "Explore every tourist destination in Desa Pelaga and Belok/Sidan, Kecamatan Petang, Bali: waterfalls, temples, trekking trails, and coffee and asparagus farms."
        : "Jelajahi seluruh destinasi wisata Desa Pelaga dan Belok/Sidan, Kecamatan Petang, Bali: air terjun, pura, jalur trekking, hingga kebun kopi dan asparagus.",
    path: "/destinasi",
    locale,
  });
}

export default async function DestinasiIndexPage({ params }: DestinasiIndexPageProps) {
  const locale = toLocale((await params).locale);
  const dict = getDictionary(locale);
  const desaList = localizedDesaList(locale);
  const destinasiList = localizedDestinasiList(locale);

  return (
    <>
      {/* A) Opener, kanvas cream, teks + kolase foto asimetris */}
      <section className="relative overflow-hidden bg-cream-50 px-5 py-16 md:px-8 lg:px-16 lg:py-24">
        <div className="pointer-events-none absolute -top-10 right-0 z-0 hidden h-56 w-56 translate-x-1/4 text-gold-500/10 lg:block xl:h-72 xl:w-72">
          <ScrollDrift rotate={60} y={60} className="h-full w-full">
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

        <div className="relative mx-auto grid max-w-6xl gap-14 lg:grid-cols-[3fr_2fr] lg:items-center lg:gap-10">
          <div>
            <SectionRule ornament="divider-horizontal-wide" label={dict.destinasiIndex.eyebrow} />
            <h1 className="mt-6 max-w-xl font-display text-display text-dark-900">
              {dict.destinasiIndex.h1}
            </h1>
            <div className="relative mt-6 max-w-lg pl-6">
              <div className="pointer-events-none absolute top-1 left-0 z-0 hidden h-full w-3 text-gold-400/25 lg:block">
                <ScrollDrift y={20} className="h-full w-full">
                  <Ornamen name="divider-vertical" className="h-full w-full" />
                </ScrollDrift>
              </div>
              <p className="relative text-lg leading-relaxed text-cream-500">
                {dict.destinasiIndex.intro}
              </p>
            </div>

            <ul className="mt-10 flex flex-wrap gap-3">
              {KATEGORI_ALL.map((kategori) => {
                const { icon: Icon, className } = KATEGORI_STYLES[kategori];
                return (
                  <li key={kategori}>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-medium ${className}`}
                    >
                      <Icon className="size-4" strokeWidth={2} aria-hidden="true" />
                      {kategoriDestinasiLabel(kategori, locale)}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Kolase foto asimetris, bukan satu banner lebar */}
          <RevealOnView variant="fade-up" delayMs={100} className="relative mx-auto w-full max-w-xs lg:max-w-none">
            <div className="pointer-events-none absolute -top-6 -right-6 z-0 hidden h-16 w-16 text-gold-400/30 sm:block">
              <ScrollDrift rotate={30} className="h-full w-full">
                <Ornamen name="floral-vertical" className="h-full w-full" />
              </ScrollDrift>
            </div>
            <div className="relative mx-auto aspect-[4/5] w-52 -rotate-3 overflow-hidden rounded-[4px] border-4 border-cream-50 shadow-xl sm:w-64 lg:mx-0">
              <ImageWithLoader
                src={HERO_PHOTO.src}
                alt={HERO_PHOTO.alt}
                fill
                sizes="256px"
                className="object-cover"
              />
            </div>
            <div className="absolute top-8 -right-2 aspect-[4/5] w-32 rotate-6 overflow-hidden rounded-[4px] border-4 border-cream-50 shadow-xl sm:w-40 lg:right-4">
              <ImageWithLoader
                src={GUMITIR_PHOTO.src}
                alt={GUMITIR_PHOTO.alt}
                fill
                sizes="160px"
                className="object-cover"
              />
            </div>
          </RevealOnView>
        </div>
      </section>

      {/* B) Sorotan + grid per desa, cream-100/cream berselang */}
      {desaList.map((desa, desaIndex) => {
        const desaDestinasi = sortDestinasi(destinasiList.filter((d) => d.desa === desa.slug));
        const [featured, ...rest] = desaDestinasi;
        const featuredFoto = featured ? DESTINASI_PHOTOS[featured.slug] : undefined;
        const featuredFotoDetail = featured ? DESTINASI_PHOTOS_SECONDARY[featured.slug] : undefined;
        const isReversed = desaIndex % 2 === 1;

        return (
          <section
            key={desa.slug}
            className={`relative overflow-hidden px-5 py-16 md:px-8 lg:px-16 lg:py-24 ${
              desaIndex % 2 === 0 ? "bg-cream-100" : "bg-cream-50"
            }`}
          >
            {desaIndex === 0 && (
              <div className="pointer-events-none absolute top-1/3 left-0 z-0 hidden h-72 w-72 -translate-x-1/3 text-dark-900/5 lg:block xl:h-96 xl:w-96">
                <ScrollDrift rotate={30} y={80} scale={0.1} className="h-full w-full">
                  <Ornamen name="barong-complex" className="h-full w-full" />
                </ScrollDrift>
              </div>
            )}
            {desaIndex === 1 && (
              <div className="pointer-events-none absolute top-1/2 right-0 z-0 hidden h-72 w-72 translate-x-1/3 -translate-y-1/2 text-gold-500/15 lg:block xl:h-96 xl:w-96">
                <ScrollDrift rotate={-90} y={80} className="h-full w-full">
                  <Ornamen name="mandala-lotus" className="h-full w-full" />
                </ScrollDrift>
              </div>
            )}

            <div className="relative mx-auto max-w-6xl">
              <div className="flex flex-wrap items-end justify-between gap-6">
                <div>
                  <SectionRule ornament="divider-horizontal" label={desa.nama} />
                  <h2 className="mt-6 font-display text-display text-dark-900">
                    {dict.destinasiIndex.jelajahiDesa(desa.nama)}
                  </h2>
                </div>
                <Link
                  href={localizedPath(`/destinasi/${desa.slug}`, locale)}
                  className="text-sm font-semibold text-dark-900 underline decoration-gold-400 decoration-2 underline-offset-4"
                >
                  {dict.destinasiIndex.lihatSemuaDestinasi(desa.nama)}
                </Link>
              </div>

              {featured && (
                <RevealOnView variant="fade-up" delayMs={80} className="relative mt-14">
                  <Link
                    href={localizedPath(`/destinasi/${featured.desa}/${featured.slug}`, locale)}
                    className={`group relative grid gap-8 lg:items-center ${
                      isReversed ? "lg:grid-cols-[1fr_2fr]" : "lg:grid-cols-[2fr_1fr]"
                    }`}
                  >
                    <div
                      className={`relative aspect-[4/3] overflow-hidden rounded-[4px] ${
                        isReversed ? "lg:order-2" : ""
                      }`}
                    >
                      {featuredFoto && (
                        <ImageWithLoader
                          src={featuredFoto.src}
                          alt={featuredFoto.alt}
                          fill
                          sizes="(min-width: 1024px) 60vw, 100vw"
                          style={
                            featuredFoto.objectPosition
                              ? { objectPosition: featuredFoto.objectPosition }
                              : undefined
                          }
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      )}
                      {featuredFotoDetail && (
                        <div className="absolute -right-6 -bottom-6 hidden h-28 w-36 overflow-hidden rounded-[4px] border-4 border-cream-100 shadow-lg lg:block">
                          <ImageWithLoader
                            src={featuredFotoDetail.src}
                            alt={featuredFotoDetail.alt}
                            fill
                            sizes="144px"
                            className="object-cover"
                          />
                        </div>
                      )}
                    </div>

                    <div className={`relative ${isReversed ? "lg:order-1" : ""}`}>
                      <Badge kategori={featured.kategori} locale={locale} />
                      <h3 className="mt-4 font-display text-title text-dark-900">
                        {featured.nama}
                      </h3>
                      <p className="mt-3 max-w-md text-sm leading-relaxed text-cream-500">
                        {featured.deskripsi}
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
                  </Link>
                </RevealOnView>
              )}

              {rest.length > 0 && (
                <div className="mt-20 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {rest.slice(0, 5).map((destinasi, index) => {
                    const foto = DESTINASI_PHOTOS[destinasi.slug];
                    return (
                      <RevealOnView key={destinasi.id} variant="fade-up" delayMs={(index % 3) * 80}>
                        <Link
                          href={localizedPath(`/destinasi/${destinasi.desa}/${destinasi.slug}`, locale)}
                          className="block h-full"
                        >
                          <Card variant="destinasi" destinasi={destinasi} locale={locale} gambar={foto} />
                        </Link>
                      </RevealOnView>
                    );
                  })}
                </div>
              )}

              {rest.length > 5 && (
                <div className="mt-10 flex justify-center">
                  <Button href={localizedPath(`/destinasi/${desa.slug}`, locale)} variant="secondary" size="md">
                    {dict.destinasiIndex.lihatDestinasiLainnya(desa.nama)}
                  </Button>
                </div>
              )}
            </div>
          </section>
        );
      })}

      {/* C) CTA, kanvas cream */}
      <section className="relative overflow-hidden bg-cream-50 px-5 py-24 text-center md:px-8 lg:px-16">
        <div className="pointer-events-none absolute top-1/2 left-1/2 z-0 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 text-gold-500/10">
          <ScrollDrift rotate={100} scale={0.2} className="h-full w-full">
            <Ornamen name="mandala-simple" className="h-full w-full" />
          </ScrollDrift>
        </div>
        <div className="pointer-events-none absolute top-4 left-4 z-0 hidden h-12 w-12 text-dark-900/10 sm:block">
          <ScrollDrift rotate={-60} y={20} className="h-full w-full">
            <Ornamen name="ornamen-vertical" className="h-full w-full" />
          </ScrollDrift>
        </div>

        <div className="relative mx-auto max-w-2xl">
          <SectionRule ornament="divider-horizontal-wide" className="mx-auto justify-center" />
          <h2 className="mt-8 font-display text-display text-dark-900">
            {dict.destinasiIndex.ctaHeading}
          </h2>
          <p className="mt-4 text-lg text-cream-500">{dict.destinasiIndex.ctaParagraph}</p>
          <div className="mt-8 flex justify-center">
            <Button href={localizedPath("/peta", locale)} variant="primary" size="lg">
              {dict.common.ctaBukaPetaKawasan}
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
