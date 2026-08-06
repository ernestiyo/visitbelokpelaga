import { BedDouble, Utensils } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { CountUp } from "@/components/ui/CountUp";
import { ImageWithLoader } from "@/components/ui/ImageWithLoader";
import { Ornamen } from "@/components/ui/Ornamen";
import { ParallaxImage } from "@/components/ui/ParallaxImage";
import { RevealOnView } from "@/components/ui/RevealOnView";
import { ScrollDrift } from "@/components/ui/ScrollDrift";
import { SectionRule } from "@/components/ui/SectionRule";
import { getDictionary } from "@/dictionaries";
import { desaList } from "@/data/desa";
import type { DesaSlug, Destinasi } from "@/data/destinasi";
import type { AccommodationLokasi } from "@/data/lokasi";
import {
  DESTINASI_PHOTOS,
  DESTINASI_PHOTOS_SECONDARY,
  GUMITIR_PHOTO,
  HERO_PHOTO,
  KOMODITAS_PHOTOS,
  type LegacyPhoto,
} from "@/lib/legacyPhotos";
import { formatCurrencyIDR } from "@/lib/format";
import type { Locale } from "@/lib/i18n";
import { localizedPath, toLocale } from "@/lib/i18n";
import { generatePageMetadata } from "@/lib/metadata";
import { touristDestinationSchema } from "@/lib/schema";
import { cn } from "@/lib/utils";
import { desaNarasiEn, localizedDesaList } from "@/translations/desa.en";
import { localizedDestinasiList } from "@/translations/destinasi.en";
import { localizedLokasiList } from "@/translations/lokasi.en";

interface DesaPageProps {
  params: Promise<{ locale: string; slug: string }>;
}

// Foto profil & narasi editorial khas tiap desa — bukan data faktual
// (koordinat/harga/dll tetap dari /data), jadi tetap ditulis langsung di sini
// seperti kalimat pembuka homepage/gastronomi/panduan.
const DESA_HERO_PHOTO: Record<DesaSlug, LegacyPhoto> = {
  pelaga: HERO_PHOTO,
  "belok-sidan": GUMITIR_PHOTO,
};

const DESA_INSET_PHOTO: Partial<Record<DesaSlug, LegacyPhoto>> = {
  pelaga: KOMODITAS_PHOTOS.Asparagus,
  "belok-sidan": KOMODITAS_PHOTOS.Jeruk,
};

const DESA_NARASI_ID: Record<DesaSlug, { tagline: string; cerita: string[] }> = {
  pelaga: {
    tagline: "Gerbang Dataran Tinggi Petang",
    cerita: [
      "Pelaga adalah titik masuk pertama begitu jalan mulai menanjak dari Ubud. Udara berangsur sejuk, kebun asparagus dan kopi menggantikan sawah, dan kabut pagi menggantung di lembah-lembah kecil sepanjang Jl. Catur.",
      "Dari sini pengunjung bisa menuruni ratusan anak tangga menuju Air Terjun Nungnung, mendaki Gunung Catur menuju Pura Puncak Mangu, atau berhenti sejenak di Jembatan Tukad Bangkung sebelum melanjutkan perjalanan ke Belok/Sidan.",
    ],
  },
  "belok-sidan": {
    tagline: "Puncak Ladang Bunga di Utara Pelaga",
    cerita: [
      "Belok/Sidan berada ratusan meter lebih tinggi dari Pelaga, dicapai lewat Jembatan Tukad Bangkung. Udaranya lebih dingin, dan hamparan bunga gumitir jingga jadi penanda paling mudah dikenali begitu memasuki kawasan ini.",
      "Selain ladang bunga, desa ini juga rumah bagi kebun kopi dan jeruk warga, air terjun yang masih sepi pengunjung, serta jalur trekking hutan dataran tinggi yang belum banyak terjamah.",
    ],
  },
};

function getNarasi(slug: DesaSlug, locale: Locale) {
  return locale === "en" ? desaNarasiEn[slug] : DESA_NARASI_ID[slug];
}

function formatKetinggian(desa: { ketinggian: { minMdpl: number; maxMdpl: number } }, suffix: string): string {
  const { minMdpl, maxMdpl } = desa.ketinggian;
  return minMdpl === maxMdpl ? `${minMdpl} ${suffix}` : `${minMdpl}-${maxMdpl} ${suffix}`;
}

export function generateStaticParams() {
  return desaList.map((desa) => ({ slug: desa.slug }));
}

export async function generateMetadata({ params }: DesaPageProps): Promise<Metadata> {
  const { locale: localeParam, slug } = await params;
  const locale = toLocale(localeParam);
  const desa = localizedDesaList(locale).find((d) => d.slug === slug);
  if (!desa) return {};
  const suffix = locale === "en" ? "masl" : "mdpl";

  const jumlahDestinasi = localizedDestinasiList(locale).filter((d) => d.desa === desa.slug).length;
  const komoditasJoin = desa.komoditasUnggulan.slice(0, 2).join(locale === "en" ? " and " : " dan ").toLowerCase();

  return generatePageMetadata({
    title:
      locale === "en"
        ? `${desa.nama}: Tourism Village Profile`
        : `${desa.nama}: Profil Desa Wisata`,
    description:
      locale === "en"
        ? `Profile of ${desa.nama}: a tourism village at ${formatKetinggian(desa, suffix)}, ${desa.jarakDariDenpasarKm} km from Denpasar, with signature produce of ${komoditasJoin} and ${jumlahDestinasi} tourist destinations.`
        : `Profil ${desa.nama}: desa wisata di ketinggian ${formatKetinggian(desa, suffix)}, ${desa.jarakDariDenpasarKm} km dari Denpasar, dengan komoditas unggulan ${komoditasJoin} serta ${jumlahDestinasi} destinasi wisata.`,
    path: `/desa/${desa.slug}`,
    locale,
    useDefaultOgImage: false,
  });
}

export default async function DesaPage({ params }: DesaPageProps) {
  const { locale: localeParam, slug } = await params;
  const locale = toLocale(localeParam);
  const dict = getDictionary(locale);
  const desa = localizedDesaList(locale).find((d) => d.slug === slug);
  if (!desa) notFound();

  const otherDesa = localizedDesaList(locale).find((d) => d.slug !== desa.slug);
  const narasi = getNarasi(desa.slug, locale);
  const heroPhoto = DESA_HERO_PHOTO[desa.slug];
  const insetPhoto = DESA_INSET_PHOTO[desa.slug];

  const destinasiLocalized = localizedDestinasiList(locale);
  const desaDestinasi = destinasiLocalized.filter((d) => d.desa === desa.slug);
  const sortedDestinasi = [...desaDestinasi].sort((a, b) => {
    const highlightDiff = b.highlight.length - a.highlight.length;
    if (highlightDiff !== 0) return highlightDiff;
    const aHasPhoto = DESTINASI_PHOTOS[a.slug] ? 1 : 0;
    const bHasPhoto = DESTINASI_PHOTOS[b.slug] ? 1 : 0;
    return bHasPhoto - aHasPhoto;
  });
  const highlightedDestinasi = sortedDestinasi.slice(0, 2);
  const restDestinasi = sortedDestinasi.slice(2);

  const lokasiLocalized = localizedLokasiList(locale);
  const kulinerList = lokasiLocalized.filter(
    (lokasi) => lokasi.jenis === "amenities" && lokasi.desa === desa.slug,
  );
  const akomodasiList = lokasiLocalized.filter(
    (lokasi): lokasi is AccommodationLokasi =>
      lokasi.jenis === "accommodation" && lokasi.desa === desa.slug,
  );

  // `label` di sini cuma dipakai sebagai bagian React key (tidak pernah
  // dirender), jadi tidak perlu diterjemahkan — cukup unik antar-item.
  const stats: Array<{ value: number; suffix: string; label: string }> = [
    {
      value: desa.ketinggian.minMdpl,
      suffix:
        desa.ketinggian.minMdpl === desa.ketinggian.maxMdpl
          ? dict.desaProfile.statSuffixMdpl
          : `–${desa.ketinggian.maxMdpl} ${dict.desaProfile.statSuffixMdpl}`,
      label: "ketinggian",
    },
    { value: desa.jarakDariDenpasarKm, suffix: dict.desaProfile.statSuffixKmDariDenpasar, label: "denpasar" },
    { value: desa.jarakDariUbudKm, suffix: dict.desaProfile.statSuffixKmDariUbud, label: "ubud" },
    { value: desaDestinasi.length, suffix: dict.desaProfile.statSuffixDestinasiWisata, label: desa.nama },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(touristDestinationSchema(desa, desaDestinasi, locale)),
        }}
      />

      {/* A) Opener — kanvas cream */}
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

        <div className="relative mx-auto max-w-6xl">
          <SectionRule ornament="divider-horizontal-wide" label={dict.desaProfile.eyebrow} />
          <h1 className="mt-6 max-w-3xl font-display text-display text-dark-900">{desa.nama}</h1>
          <p className="mt-2 text-sm font-semibold tracking-[0.2em] text-gold-600 uppercase">
            {narasi.tagline}
          </p>
          <div className="relative mt-6 max-w-2xl pl-6">
            <div className="pointer-events-none absolute top-1 left-0 z-0 hidden h-full w-3 text-gold-400/25 lg:block">
              <ScrollDrift y={20} className="h-full w-full">
                <Ornamen name="divider-vertical" className="h-full w-full" />
              </ScrollDrift>
            </div>
            <p className="relative text-lg leading-relaxed text-cream-500">{desa.deskripsi}</p>
          </div>
        </div>
      </section>

      {/* B) Cerita & Angka — kanvas cream-100, panel asimetris + bleed foto */}
      <section className="relative overflow-hidden bg-cream-100 px-5 py-16 md:px-8 lg:px-16 lg:py-24">
        <div className="pointer-events-none absolute top-1/3 left-0 z-0 hidden h-72 w-72 -translate-x-1/3 text-dark-900/5 lg:block xl:h-96 xl:w-96">
          <ScrollDrift rotate={30} y={80} scale={0.1} className="h-full w-full">
            <Ornamen name="barong-complex" className="h-full w-full" />
          </ScrollDrift>
        </div>

        <div className="relative mx-auto max-w-6xl">
          <SectionRule ornament="divider-horizontal-2" label={dict.desaProfile.ceritaLabel} />

          <div className="mt-10 grid gap-10 lg:grid-cols-[3fr_2fr] lg:items-start lg:gap-16">
            <RevealOnView variant="fade-up" className="relative">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[4px] sm:aspect-[16/10]">
                <ParallaxImage
                  src={heroPhoto.src}
                  alt={heroPhoto.alt}
                  intensity={30}
                  sizes="(min-width: 1024px) 60vw, 100vw"
                  eager
                  className="absolute inset-0"
                />
              </div>
              {insetPhoto && (
                <div className="absolute -right-4 -bottom-6 hidden h-28 w-36 overflow-hidden rounded-[4px] border-4 border-cream-100 shadow-lg sm:block lg:-right-8">
                  <ImageWithLoader
                    src={insetPhoto.src}
                    alt={insetPhoto.alt}
                    fill
                    sizes="144px"
                    className="object-cover"
                  />
                </div>
              )}
            </RevealOnView>

            <RevealOnView variant="fade-up" delayMs={100}>
              <h2 className="font-display text-title text-dark-900 sm:text-display">
                {narasi.tagline}
              </h2>
              <div className="mt-5 space-y-4">
                {narasi.cerita.map((paragraf, index) => (
                  <p key={index} className="text-sm leading-relaxed text-cream-500 sm:text-base">
                    {paragraf}
                  </p>
                ))}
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
            </RevealOnView>
          </div>

          <div className="mt-16 grid grid-cols-2 gap-x-8 gap-y-10 border-t border-cream-200 pt-12 sm:grid-cols-4">
            {stats.map((stat, index) => (
              <RevealOnView key={stat.suffix + index} variant="fade-up" delayMs={index * 80}>
                <p className="font-display text-4xl text-dark-900 sm:text-5xl">
                  <CountUp value={stat.value} locale={locale} className="tabular-nums" />
                </p>
                <p className="mt-1 text-sm text-cream-500">{stat.suffix}</p>
                <SectionRule ornament="divider-horizontal" className="mt-3" />
              </RevealOnView>
            ))}
          </div>
        </div>
      </section>

      {/* C) Destinasi Unggulan — kanvas cream, story layout + grid */}
      <section className="relative overflow-hidden bg-cream-50 px-5 py-16 md:px-8 lg:px-16 lg:py-24">
        <div className="pointer-events-none absolute top-1/2 right-0 z-0 hidden h-80 w-80 translate-x-1/3 -translate-y-1/2 text-gold-500/15 lg:block xl:h-96 xl:w-96">
          <ScrollDrift rotate={-90} y={80} className="h-full w-full">
            <Ornamen name="mandala-lotus" className="h-full w-full" />
          </ScrollDrift>
        </div>

        <div className="relative mx-auto max-w-6xl">
          <SectionRule ornament="divider-horizontal" label={dict.desaProfile.destinasiUnggulanLabel} />
          <h2 className="mt-6 font-display text-display text-dark-900">
            {dict.desaProfile.yangWajibDisinggahi(desa.nama)}
          </h2>

          <div className="mt-16">
            {highlightedDestinasi.map((destinasi, index) => {
              const isReversed = index % 2 === 1;
              const foto = DESTINASI_PHOTOS[destinasi.slug];
              const fotoDetail = DESTINASI_PHOTOS_SECONDARY[destinasi.slug];
              const ordinal = String(index + 1).padStart(2, "0");

              return (
                <RevealOnView
                  key={destinasi.id}
                  variant="fade-up"
                  delayMs={index * 100}
                  className={index > 0 ? "mt-20 lg:mt-28" : ""}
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
                          style={foto.objectPosition ? { objectPosition: foto.objectPosition } : undefined}
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      )}
                      {fotoDetail && (
                        <div className="absolute -right-6 -bottom-6 hidden h-28 w-36 overflow-hidden rounded-[4px] border-4 border-cream-50 shadow-lg lg:block">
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
                        <span className="block text-6xl leading-none font-bold text-dark-900/8 sm:text-7xl lg:text-colossal">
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
                        </span>
                      </div>
                    </div>
                  </Link>
                </RevealOnView>
              );
            })}
          </div>

          {restDestinasi.length > 0 && (
            <div className="mt-24">
              <SectionRule ornament="divider-horizontal-2" label={dict.desaProfile.selengkapnyaLabel} />
              <h3 className="mt-6 font-display text-title text-dark-900">
                {dict.desaProfile.destinasiLainnya(desa.nama)}
              </h3>
              <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {restDestinasi.map((destinasi: Destinasi, index) => {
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
          )}
        </div>
      </section>

      {/* D) Kuliner & Menginap — kanvas cream-100, dua panel asimetris */}
      <section className="relative overflow-hidden bg-cream-100 px-5 py-16 md:px-8 lg:px-16 lg:py-24">
        <div className="pointer-events-none absolute top-4 left-1/2 z-0 hidden h-16 w-6 -translate-x-1/2 text-gold-400/30 lg:block">
          <ScrollDrift y={20} rotate={10} className="h-full w-full">
            <Ornamen name="floral-vertical" className="h-full w-full" />
          </ScrollDrift>
        </div>

        <div className="relative mx-auto max-w-6xl">
          <SectionRule ornament="divider-horizontal" label={dict.desaProfile.kulinerMenginapLabel} />
          <h2 className="mt-6 font-display text-display text-dark-900">
            {dict.desaProfile.setelahMenjelajah}
          </h2>

          <div className="mt-12 grid gap-12 lg:grid-cols-2">
            <RevealOnView variant="fade-up">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-dark-900 text-cream-50">
                <Utensils size={18} strokeWidth={2} aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-display text-lg text-dark-900">
                {dict.desaProfile.restoCafeWarung(kulinerList.length)}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {kulinerList.map((lokasi) => (
                  <li key={lokasi.id}>
                    <Link
                      href={localizedPath(`/peta?lokasi=${lokasi.slug}`, locale)}
                      className="inline-block rounded-full border border-cream-200 bg-cream-50 px-3 py-1.5 text-sm text-dark-700 transition-colors hover:border-gold-500 hover:text-dark-900"
                    >
                      {lokasi.nama}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href={localizedPath("/gastronomi", locale)}
                className="mt-6 inline-block text-sm font-semibold text-dark-900 underline decoration-gold-400 decoration-2 underline-offset-4"
              >
                {dict.desaProfile.cariKuliner}
              </Link>
            </RevealOnView>

            <RevealOnView variant="fade-up" delayMs={100}>
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-dark-900 text-cream-50">
                <BedDouble size={18} strokeWidth={2} aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-display text-lg text-dark-900">
                {dict.desaProfile.tempatMenginap(akomodasiList.length)}
              </h3>
              <ul className="mt-4 space-y-3">
                {akomodasiList.map((lokasi) => (
                  <li key={lokasi.id}>
                    <Link
                      href={localizedPath(`/peta?lokasi=${lokasi.slug}`, locale)}
                      className="flex items-center justify-between gap-3 rounded-[4px] border border-cream-200 bg-cream-50 px-4 py-3 text-sm transition-colors hover:border-gold-500"
                    >
                      <span className="font-medium text-dark-800">{lokasi.nama}</span>
                      <span className="shrink-0 text-xs font-semibold text-gold-600">
                        {dict.desaProfile.mulaiHarga(formatCurrencyIDR(lokasi.hargaMulaiPerMalam, locale))}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </RevealOnView>
          </div>
        </div>
      </section>

      {/* E) Desa Lainnya + CTA — kanvas cream */}
      {otherDesa && (
        <section className="relative overflow-hidden bg-cream-50 px-5 py-16 text-center md:px-8 lg:px-16 lg:py-24">
          <div className="pointer-events-none absolute top-1/2 left-1/2 z-0 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 text-gold-500/10">
            <ScrollDrift rotate={100} scale={0.2} className="h-full w-full">
              <Ornamen name="mandala-simple" className="h-full w-full" />
            </ScrollDrift>
          </div>

          <div className="relative mx-auto max-w-2xl">
            <SectionRule ornament="divider-horizontal-wide" className="mx-auto justify-center" />
            <h2 className="mt-8 font-display text-display text-dark-900">
              {dict.desaProfile.lanjutkanKe(otherDesa.nama)}
            </h2>
            <p className="mt-4 text-lg text-cream-500">{otherDesa.deskripsi}</p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Button href={localizedPath(`/desa/${otherDesa.slug}`, locale)} variant="primary" size="lg">
                {dict.destinasiIndex.jelajahiDesa(otherDesa.nama)}
              </Button>
              <Button href={localizedPath("/peta", locale)} variant="secondary" size="lg">
                {dict.common.ctaBukaPetaKawasan}
              </Button>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
