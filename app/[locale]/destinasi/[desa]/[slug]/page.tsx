import { Clock, MapPin, Sparkles, Ticket } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ImageWithLoader } from "@/components/ui/ImageWithLoader";
import { Ornamen } from "@/components/ui/Ornamen";
import { ParallaxImage } from "@/components/ui/ParallaxImage";
import { RevealOnView } from "@/components/ui/RevealOnView";
import { ScrollDrift } from "@/components/ui/ScrollDrift";
import { SectionRule } from "@/components/ui/SectionRule";
import { getDictionary } from "@/dictionaries";
import { destinasiList } from "@/data/destinasi";
import {
  DESTINASI_PHOTOS,
  DESTINASI_PHOTOS_SECONDARY,
} from "@/lib/legacyPhotos";
import { formatCurrencyIDR, localizeJamBuka } from "@/lib/format";
import { localizedPath, toLocale } from "@/lib/i18n";
import { kategoriDestinasiLabel } from "@/lib/labels";
import { googleMapsDirectionsUrl } from "@/lib/maps";
import { generatePageMetadata } from "@/lib/metadata";
import { breadcrumbListSchema, faqPageSchema, touristAttractionSchema } from "@/lib/schema";
import { localizedDesaList } from "@/translations/desa.en";
import { localizedDestinasiList } from "@/translations/destinasi.en";

interface DestinasiPageProps {
  params: Promise<{ locale: string; desa: string; slug: string }>;
}

export function generateStaticParams() {
  return destinasiList.map((destinasi) => ({
    desa: destinasi.desa,
    slug: destinasi.slug,
  }));
}

export async function generateMetadata({
  params,
}: DestinasiPageProps): Promise<Metadata> {
  const { locale: localeParam, desa, slug } = await params;
  const locale = toLocale(localeParam);
  const dict = getDictionary(locale);
  const destinasi = localizedDestinasiList(locale).find(
    (d) => d.desa === desa && d.slug === slug,
  );
  if (!destinasi) return {};
  const desaLabel = dict.common.desaLabel[destinasi.desa];
  const kategoriLabel = kategoriDestinasiLabel(destinasi.kategori, locale);

  return generatePageMetadata({
    title:
      locale === "en"
        ? `${destinasi.nama}: ${kategoriLabel} in ${desaLabel}`
        : `${destinasi.nama}: ${kategoriLabel} di ${desaLabel}`,
    description: destinasi.deskripsi,
    path: `/destinasi/${destinasi.desa}/${destinasi.slug}`,
    locale,
    useDefaultOgImage: false,
  });
}

export default async function DestinasiDetailPage({
  params,
}: DestinasiPageProps) {
  const { locale: localeParam, desa, slug } = await params;
  const locale = toLocale(localeParam);
  const dict = getDictionary(locale);
  const destinasiLocalized = localizedDestinasiList(locale);
  const desaLocalized = localizedDesaList(locale);
  const destinasi = destinasiLocalized.find(
    (d) => d.desa === desa && d.slug === slug,
  );
  if (!destinasi) notFound();

  const desaLabel = dict.common.desaLabel[destinasi.desa];
  const desaProfil = desaLocalized.find((d) => d.slug === destinasi.desa);
  const foto = DESTINASI_PHOTOS[destinasi.slug];
  const fotoDetail = DESTINASI_PHOTOS_SECONDARY[destinasi.slug];

  const destinasiLain = destinasiLocalized
    .filter((d) => d.desa === destinasi.desa && d.slug !== destinasi.slug)
    .sort((a, b) => {
      const highlightDiff = b.highlight.length - a.highlight.length;
      if (highlightDiff !== 0) return highlightDiff;
      const aHasPhoto = DESTINASI_PHOTOS[a.slug] ? 1 : 0;
      const bHasPhoto = DESTINASI_PHOTOS[b.slug] ? 1 : 0;
      return bHasPhoto - aHasPhoto;
    })
    .slice(0, 3);

  const breadcrumbItems = [
    { name: dict.common.breadcrumbDestinasi, path: "/destinasi" },
    { name: desaLabel, path: `/destinasi/${destinasi.desa}` },
    { name: destinasi.nama, path: `/destinasi/${destinasi.desa}/${destinasi.slug}` },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(touristAttractionSchema(destinasi, locale)),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbListSchema(breadcrumbItems, locale)),
        }}
      />
      {destinasi.faq.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(faqPageSchema(destinasi.faq, locale)),
          }}
        />
      )}

      {/* A) Opener, kanvas cream, breadcrumb + judul + foto bleed */}
      <section className="relative overflow-hidden bg-cream-50 px-5 py-16 md:px-8 lg:px-16 lg:py-24">
        <div className="pointer-events-none absolute -top-10 right-0 z-0 hidden h-56 w-56 translate-x-1/4 text-gold-500/10 lg:block xl:h-72 xl:w-72">
          <ScrollDrift rotate={50} y={60} className="h-full w-full">
            <Ornamen name="mandala-simple" className="h-full w-full" />
          </ScrollDrift>
        </div>

        <div className="relative mx-auto max-w-6xl">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-cream-500">
            <Link href={localizedPath("/destinasi", locale)} className="transition-colors hover:text-dark-800">
              {dict.common.breadcrumbDestinasi}
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              href={localizedPath(`/destinasi/${destinasi.desa}`, locale)}
              className="transition-colors hover:text-dark-800"
            >
              {desaLabel}
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-dark-800">{destinasi.nama}</span>
          </nav>

          <div className="mt-6">
            <Badge kategori={destinasi.kategori} locale={locale} />
          </div>
          <h1 className="mt-4 max-w-3xl font-display text-display text-dark-900 sm:text-hero">
            {destinasi.nama}
          </h1>
          <div className="relative mt-6 max-w-2xl pl-6">
            <div className="pointer-events-none absolute top-1 left-0 z-0 hidden h-full w-3 text-gold-400/25 lg:block">
              <ScrollDrift y={20} className="h-full w-full">
                <Ornamen name="divider-vertical" className="h-full w-full" />
              </ScrollDrift>
            </div>
            <p className="relative text-lg leading-relaxed text-cream-500">
              {destinasi.deskripsi}
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 size-5 shrink-0 text-gold-600" strokeWidth={2} aria-hidden="true" />
              <div>
                <p className="text-caption tracking-wide text-cream-500 uppercase">{dict.destinasiDetail.labelJamBuka}</p>
                <p className="mt-1 text-sm font-medium text-dark-800">{localizeJamBuka(destinasi.jamBuka, locale)}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Ticket className="mt-0.5 size-5 shrink-0 text-gold-600" strokeWidth={2} aria-hidden="true" />
              <div>
                <p className="text-caption tracking-wide text-cream-500 uppercase">{dict.destinasiDetail.labelTiketMasuk}</p>
                <p className="mt-1 text-sm font-medium text-dark-800">
                  {formatCurrencyIDR(destinasi.hargaTiket, locale)}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 size-5 shrink-0 text-gold-600" strokeWidth={2} aria-hidden="true" />
              <div>
                <p className="text-caption tracking-wide text-cream-500 uppercase">{dict.destinasiDetail.labelDesa}</p>
                <p className="mt-1 text-sm font-medium text-dark-800">
                  {desaLabel}
                </p>
              </div>
            </div>
          </div>

          {foto && (
            <RevealOnView variant="fade-up" delayMs={100} className="relative mt-14">
              <div className="relative aspect-[16/9] overflow-hidden rounded-[4px] sm:aspect-[21/9]">
                <ParallaxImage
                  src={foto.src}
                  alt={foto.alt}
                  intensity={30}
                  sizes="(min-width: 1024px) 80vw, 100vw"
                  eager
                  className="absolute inset-0"
                />
              </div>
              {fotoDetail && (
                <div className="absolute -right-4 -bottom-6 hidden h-28 w-40 overflow-hidden rounded-[4px] border-4 border-cream-50 shadow-lg sm:block lg:-right-8">
                  <ImageWithLoader
                    src={fotoDetail.src}
                    alt={fotoDetail.alt}
                    fill
                    sizes="160px"
                    className="object-cover"
                  />
                </div>
              )}
            </RevealOnView>
          )}
        </div>
      </section>

      {/* B) Highlight, kanvas cream-100 */}
      {destinasi.highlight.length > 0 && (
        <section className="relative overflow-hidden bg-cream-100 px-5 py-16 md:px-8 lg:px-16 lg:py-24">
          <div className="pointer-events-none absolute top-1/3 left-0 z-0 hidden h-72 w-72 -translate-x-1/3 text-dark-900/5 lg:block xl:h-96 xl:w-96">
            <ScrollDrift rotate={25} y={80} scale={0.1} className="h-full w-full">
              <Ornamen name="barong-complex" className="h-full w-full" />
            </ScrollDrift>
          </div>
          <div className="pointer-events-none absolute top-8 right-8 z-0 hidden h-16 w-16 text-gold-400/25 lg:block">
            <ScrollDrift rotate={35} className="h-full w-full">
              <Ornamen name="floral-vertical" className="h-full w-full" />
            </ScrollDrift>
          </div>

          <div className="relative mx-auto max-w-6xl">
            <SectionRule ornament="divider-horizontal-2" label={dict.destinasiDetail.kenapaKesiniLabel} />
            <h2 className="mt-6 font-display text-display text-dark-900">
              {dict.destinasiDetail.headingHighlight(destinasi.nama)}
            </h2>

            <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {destinasi.highlight.map((item, index) => (
                <RevealOnView key={item} variant="fade-up" delayMs={index * 80}>
                  <li className="flex gap-4">
                    <span className="mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-dark-900 text-gold-400">
                      <Sparkles className="size-4" strokeWidth={2} aria-hidden="true" />
                    </span>
                    <p className="text-sm leading-relaxed text-dark-700">{item}</p>
                  </li>
                </RevealOnView>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* C) Tips & Akses, kanvas cream */}
      <section className="relative overflow-hidden bg-cream-50 px-5 py-16 md:px-8 lg:px-16 lg:py-24">
        <div className="pointer-events-none absolute bottom-0 left-0 z-0 h-24 w-24 -translate-x-4 translate-y-4 text-dark-900/8">
          <RevealOnView variant="fade-float" className="h-full w-full">
            <ScrollDrift rotate={-30} className="h-full w-full">
              <Ornamen name="corner-accent" className="h-full w-full" />
            </ScrollDrift>
          </RevealOnView>
        </div>

        <div className="relative mx-auto max-w-6xl">
          <div className="grid gap-12 lg:grid-cols-[3fr_2fr] lg:items-start">
            <div>
              <SectionRule ornament="divider-horizontal" label={dict.destinasiDetail.tipsBerkunjungLabel} />
              {destinasi.tips.length > 0 ? (
                <ul className="mt-8 space-y-5">
                  {destinasi.tips.map((tip, index) => (
                    <RevealOnView key={tip} variant="fade-up" delayMs={index * 80}>
                      <li className="flex gap-4 border-b border-cream-200 pb-5 last:border-0">
                        <span className="mt-0.5 h-2 w-2 shrink-0 rounded-full bg-gold-500" />
                        <p className="text-sm leading-relaxed text-cream-500">{tip}</p>
                      </li>
                    </RevealOnView>
                  ))}
                </ul>
              ) : (
                <p className="mt-8 text-sm leading-relaxed text-cream-500">
                  {dict.destinasiDetail.tipsKosong}
                </p>
              )}
            </div>

            <RevealOnView
              variant="fade-up"
              delayMs={100}
              className="rounded-[4px] border border-cream-200 bg-cream-100 p-8"
            >
              <p className="text-caption tracking-[0.2em] text-cream-500 uppercase">
                {dict.destinasiDetail.lokasiLabel}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-dark-700">
                {dict.destinasiDetail.lokasiDeskripsi(destinasi.nama, desaLabel)}
              </p>
              <div className="mt-6 flex flex-col gap-3">
                <Button
                  href={googleMapsDirectionsUrl(destinasi.koordinat)}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  size="md"
                  iconLeft={<MapPin className="size-4" aria-hidden="true" />}
                  className="w-full"
                >
                  {dict.destinasiDetail.ruteButton}
                </Button>
                <Button href={localizedPath("/peta", locale)} variant="secondary" size="md" className="w-full">
                  {dict.destinasiDetail.petaButton}
                </Button>
              </div>
            </RevealOnView>
          </div>
        </div>
      </section>

      {/* D) FAQ, kanvas cream-100 */}
      {destinasi.faq.length > 0 && (
        <section className="relative overflow-hidden bg-cream-100 px-5 py-16 md:px-8 lg:px-16 lg:py-24">
          <div className="pointer-events-none absolute top-10 right-10 z-0 hidden h-16 w-16 text-gold-400/25 lg:block">
            <ScrollDrift rotate={35} className="h-full w-full">
              <Ornamen name="floral-vertical" className="h-full w-full" />
            </ScrollDrift>
          </div>

          <div className="relative mx-auto max-w-4xl">
            <SectionRule ornament="divider-horizontal" label={dict.destinasiDetail.tanyaJawabLabel} />
            <h2 className="mt-6 font-display text-display text-dark-900">
              {dict.destinasiDetail.pertanyaanUmum}
            </h2>

            <div className="mt-10 divide-y divide-cream-200 border-t border-cream-200">
              {destinasi.faq.map((item) => (
                <details key={item.pertanyaan} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg text-dark-900 marker:content-none">
                    {item.pertanyaan}
                    <span className="shrink-0 text-2xl leading-none text-gold-600 transition-transform duration-300 group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-cream-500">
                    {item.jawaban}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* E) Destinasi lain + kembali ke desa, kanvas cream */}
      <section className="relative overflow-hidden bg-cream-50 px-5 py-16 md:px-8 lg:px-16 lg:py-24">
        <div className="pointer-events-none absolute top-1/2 right-0 z-0 hidden h-72 w-72 translate-x-1/3 -translate-y-1/2 text-gold-500/15 lg:block xl:h-96 xl:w-96">
          <ScrollDrift rotate={-90} y={80} className="h-full w-full">
            <Ornamen name="mandala-lotus" className="h-full w-full" />
          </ScrollDrift>
        </div>

        <div className="relative mx-auto max-w-6xl">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <SectionRule ornament="divider-horizontal" label={dict.destinasiDetail.selengkapnyaLabel} />
              <h2 className="mt-6 font-display text-display text-dark-900">
                {dict.destinasiDetail.destinasiLainDi(desaLabel)}
              </h2>
            </div>
            {desaProfil && (
              <Link
                href={localizedPath(`/desa/${desaProfil.slug}`, locale)}
                className="text-sm font-semibold text-dark-900 underline decoration-gold-400 decoration-2 underline-offset-4"
              >
                {dict.destinasiDetail.profilDesaLink(desaLabel)}
              </Link>
            )}
          </div>

          {destinasiLain.length > 0 ? (
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {destinasiLain.map((item, index) => {
                const itemFoto = DESTINASI_PHOTOS[item.slug];
                return (
                  <RevealOnView key={item.id} variant="fade-up" delayMs={index * 80}>
                    <Link href={localizedPath(`/destinasi/${item.desa}/${item.slug}`, locale)} className="block h-full">
                      <Card variant="destinasi" destinasi={item} locale={locale} gambar={itemFoto} />
                    </Link>
                  </RevealOnView>
                );
              })}
            </div>
          ) : (
            <p className="mt-12 text-sm text-cream-500">
              {dict.destinasiDetail.satuSatunya}
            </p>
          )}

          <div className="mt-16 flex justify-center">
            <Button href={localizedPath(`/destinasi/${destinasi.desa}`, locale)} variant="primary" size="lg">
              {dict.destinasiDetail.lihatSemuaDestinasi(desaLabel)}
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
