import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge, KATEGORI_STYLES } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ImageWithLoader } from "@/components/ui/ImageWithLoader";
import { Ornamen } from "@/components/ui/Ornamen";
import type { OrnamenName } from "@/lib/ornamen";
import { RevealOnView } from "@/components/ui/RevealOnView";
import { ScrollDrift } from "@/components/ui/ScrollDrift";
import { SectionRule } from "@/components/ui/SectionRule";
import { getDictionary } from "@/dictionaries";
import { desaList } from "@/data/desa";
import type { KategoriDestinasi } from "@/data/destinasi";
import { DESTINASI_PHOTOS, DESTINASI_PHOTOS_SECONDARY } from "@/lib/legacyPhotos";
import { localizedPath, toLocale } from "@/lib/i18n";
import { kategoriDestinasiLabel } from "@/lib/labels";
import { generatePageMetadata } from "@/lib/metadata";
import { localizedDesaList } from "@/translations/desa.en";
import { localizedDestinasiList } from "@/translations/destinasi.en";

interface DesaDestinasiPageProps {
  params: Promise<{ locale: string; desa: string }>;
}

const KATEGORI_ORDER: KategoriDestinasi[] = [
  "Alam",
  "Petualangan",
  "Budaya",
  "Religi",
  "Panorama",
  "Agro",
];

const SECTION_ORNAMENTS: OrnamenName[] = [
  "barong-complex",
  "mandala-lotus",
  "barong-face",
  "mandala-simple",
];

function formatKetinggian(minMdpl: number, maxMdpl: number, suffix: string): string {
  return minMdpl === maxMdpl ? `${minMdpl} ${suffix}` : `${minMdpl}-${maxMdpl} ${suffix}`;
}

export function generateStaticParams() {
  return desaList.map((desa) => ({ desa: desa.slug }));
}

export async function generateMetadata({
  params,
}: DesaDestinasiPageProps): Promise<Metadata> {
  const { locale: localeParam, desa: desaSlug } = await params;
  const locale = toLocale(localeParam);
  const desa = localizedDesaList(locale).find((d) => d.slug === desaSlug);
  if (!desa) return {};
  const suffix = locale === "en" ? "masl" : "mdpl";

  return generatePageMetadata({
    title:
      locale === "en"
        ? `${desa.nama} Tourist Destinations`
        : `Destinasi Wisata ${desa.nama}`,
    description:
      locale === "en"
        ? `A range of tourist destinations in ${desa.nama}, Kecamatan Petang, Bali: from nature and culture to agrotourism at ${formatKetinggian(desa.ketinggian.minMdpl, desa.ketinggian.maxMdpl, suffix)}.`
        : `Ragam destinasi wisata di ${desa.nama}, Kecamatan Petang, Bali: dari alam, budaya, hingga agrowisata di ketinggian ${formatKetinggian(desa.ketinggian.minMdpl, desa.ketinggian.maxMdpl, suffix)}.`,
    path: `/destinasi/${desa.slug}`,
    locale,
  });
}

export default async function DesaDestinasiPage({
  params,
}: DesaDestinasiPageProps) {
  const { locale: localeParam, desa: desaSlug } = await params;
  const locale = toLocale(localeParam);
  const dict = getDictionary(locale);
  const localizedDesa = localizedDesaList(locale);
  const localizedDestinasi = localizedDestinasiList(locale);
  const desa = localizedDesa.find((d) => d.slug === desaSlug);
  if (!desa) notFound();

  const otherDesa = localizedDesa.find((d) => d.slug !== desa.slug);
  const desaDestinasi = localizedDestinasi.filter((d) => d.desa === desa.slug);

  const sortedDestinasi = [...desaDestinasi].sort((a, b) => {
    const highlightDiff = b.highlight.length - a.highlight.length;
    if (highlightDiff !== 0) return highlightDiff;
    const aHasPhoto = DESTINASI_PHOTOS[a.slug] ? 1 : 0;
    const bHasPhoto = DESTINASI_PHOTOS[b.slug] ? 1 : 0;
    return bHasPhoto - aHasPhoto;
  });
  const featured = sortedDestinasi[0];
  const featuredFoto = featured ? DESTINASI_PHOTOS[featured.slug] : undefined;
  const featuredFotoDetail = featured ? DESTINASI_PHOTOS_SECONDARY[featured.slug] : undefined;

  const kategoriGroups = KATEGORI_ORDER.map((kategori) => ({
    kategori,
    items: desaDestinasi.filter(
      (d) => d.kategori === kategori && d.slug !== featured?.slug,
    ),
  })).filter((group) => group.items.length > 0);

  return (
    <>
      {/* A) Opener, kanvas cream */}
      <section className="relative overflow-hidden bg-cream-50 px-5 py-16 md:px-8 lg:px-16 lg:py-24">
        <div className="pointer-events-none absolute -top-10 right-0 z-0 hidden h-56 w-56 translate-x-1/4 text-gold-500/10 lg:block xl:h-72 xl:w-72">
          <ScrollDrift rotate={65} y={60} className="h-full w-full">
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

        <div className="relative mx-auto max-w-6xl">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-cream-500">
            <Link href={localizedPath("/destinasi", locale)} className="transition-colors hover:text-dark-800">
              {dict.common.breadcrumbDestinasi}
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-dark-800">{desa.nama}</span>
          </nav>

          <SectionRule ornament="divider-horizontal-wide" label={dict.common.breadcrumbDestinasi} className="mt-6" />
          <h1 className="mt-6 max-w-3xl font-display text-display text-dark-900">
            {dict.destinasiDesaIndex.h1(desa.nama)}
          </h1>
          <div className="relative mt-6 max-w-2xl pl-6">
            <div className="pointer-events-none absolute top-1 left-0 z-0 hidden h-full w-3 text-gold-400/25 lg:block">
              <ScrollDrift y={20} className="h-full w-full">
                <Ornamen name="divider-vertical" className="h-full w-full" />
              </ScrollDrift>
            </div>
            <p className="relative text-lg leading-relaxed text-cream-500">
              {desa.deskripsi}
            </p>
          </div>

          <Link
            href={localizedPath(`/desa/${desa.slug}`, locale)}
            className="mt-6 inline-block text-sm font-semibold text-dark-900 underline decoration-gold-400 decoration-2 underline-offset-4"
          >
            {dict.destinasiDesaIndex.lihatProfilDesa(desa.nama)}
          </Link>
        </div>
      </section>

      {/* B) Sorotan utama, kanvas cream-100 */}
      {featured && (
        <section className="relative overflow-hidden bg-cream-100 px-5 py-16 md:px-8 lg:px-16 lg:py-24">
          <div className="pointer-events-none absolute top-1/3 left-0 z-0 hidden h-72 w-72 -translate-x-1/3 text-dark-900/5 lg:block xl:h-96 xl:w-96">
            <ScrollDrift rotate={30} y={80} scale={0.1} className="h-full w-full">
              <Ornamen name="barong-complex" className="h-full w-full" />
            </ScrollDrift>
          </div>

          <div className="relative mx-auto max-w-6xl">
            <SectionRule ornament="divider-horizontal-2" label={dict.destinasiDesaIndex.palingLayakDisinggahi} />

            <RevealOnView variant="fade-up" delayMs={80} className="relative mt-12">
              <Link
                href={localizedPath(`/destinasi/${featured.desa}/${featured.slug}`, locale)}
                className="group relative grid gap-8 lg:grid-cols-[2fr_1fr] lg:items-center"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-[4px]">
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

                <div className="relative">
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
          </div>
        </section>
      )}

      {/* C) Grid destinasi per kategori, cream/cream-100 berselang */}
      {kategoriGroups.map((group, groupIndex) => {
        const { icon: KategoriIcon } = KATEGORI_STYLES[group.kategori];
        const ornamentName = SECTION_ORNAMENTS[groupIndex % SECTION_ORNAMENTS.length];
        const kategoriLabel = kategoriDestinasiLabel(group.kategori, locale);

        return (
          <section
            key={group.kategori}
            className={`relative overflow-hidden px-5 py-16 md:px-8 lg:px-16 lg:py-24 ${
              groupIndex % 2 === 0 ? "bg-cream-50" : "bg-cream-100"
            }`}
          >
            <div className="pointer-events-none absolute top-1/2 right-0 z-0 hidden h-72 w-72 translate-x-1/3 -translate-y-1/2 text-gold-500/15 lg:block xl:h-96 xl:w-96">
              <ScrollDrift
                rotate={groupIndex % 2 === 0 ? -90 : 90}
                y={80}
                scale={0.1}
                className="h-full w-full"
              >
                <Ornamen name={ornamentName} className="h-full w-full" />
              </ScrollDrift>
            </div>

            <div className="relative mx-auto max-w-6xl">
              <div className="flex items-center gap-3">
                <span className="inline-flex size-10 items-center justify-center rounded-full bg-dark-900 text-cream-50">
                  <KategoriIcon className="size-4.5" strokeWidth={2} aria-hidden="true" />
                </span>
                <SectionRule ornament="divider-horizontal" label={kategoriLabel} />
              </div>
              <h2 className="mt-6 font-display text-title text-dark-900 sm:text-display">
                {dict.destinasiDesaIndex.destinasiKategori(kategoriLabel)}
              </h2>

              <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {group.items.map((destinasi, index) => {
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
            </div>
          </section>
        );
      })}

      {/* D) Lanjut ke desa lain + peta, kanvas cream */}
      <section className="relative overflow-hidden bg-cream-50 px-5 py-16 text-center md:px-8 lg:px-16 lg:py-24">
        <div className="pointer-events-none absolute top-1/2 left-1/2 z-0 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 text-gold-500/10">
          <ScrollDrift rotate={100} scale={0.2} className="h-full w-full">
            <Ornamen name="mandala-simple" className="h-full w-full" />
          </ScrollDrift>
        </div>

        <div className="relative mx-auto max-w-2xl">
          <SectionRule ornament="divider-horizontal-wide" className="mx-auto justify-center" />
          {otherDesa && (
            <>
              <h2 className="mt-8 font-display text-display text-dark-900">
                {dict.destinasiDesaIndex.lanjutkanKe(otherDesa.nama)}
              </h2>
              <p className="mt-4 text-lg text-cream-500">{otherDesa.deskripsi}</p>
            </>
          )}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            {otherDesa && (
              <Button href={localizedPath(`/destinasi/${otherDesa.slug}`, locale)} variant="primary" size="lg">
                {dict.common.breadcrumbDestinasi} {otherDesa.nama}
              </Button>
            )}
            <Button href={localizedPath("/peta", locale)} variant="secondary" size="lg">
              {dict.common.ctaBukaPetaKawasan}
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
