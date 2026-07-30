import { Clock, MapPin, Ticket } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge, KATEGORI_STYLES } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ImageWithLoader } from "@/components/ui/ImageWithLoader";
import { Ornamen } from "@/components/ui/Ornamen";
import { ParallaxImage } from "@/components/ui/ParallaxImage";
import { RevealOnView } from "@/components/ui/RevealOnView";
import { ScrollDrift } from "@/components/ui/ScrollDrift";
import { SectionRule } from "@/components/ui/SectionRule";
import { desaList } from "@/data/desa";
import type { DesaSlug } from "@/data/destinasi";
import { destinasiList } from "@/data/destinasi";
import {
  DESTINASI_PHOTOS,
  DESTINASI_PHOTOS_SECONDARY,
} from "@/lib/legacyPhotos";
import { googleMapsDirectionsUrl } from "@/lib/maps";
import { generatePageMetadata } from "@/lib/metadata";
import { faqPageSchema, touristAttractionSchema } from "@/lib/schema";
import { cn } from "@/lib/utils";

interface DestinasiPageProps {
  params: Promise<{ desa: string; slug: string }>;
}

const DESA_LABEL: Record<DesaSlug, string> = {
  pelaga: "Pelaga",
  "belok-sidan": "Belok/Sidan",
};

function formatHarga(harga: number | null): string {
  if (harga === null) return "Gratis";
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(harga);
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
  const { desa, slug } = await params;
  const destinasi = destinasiList.find(
    (d) => d.desa === desa && d.slug === slug,
  );
  if (!destinasi) return {};

  return generatePageMetadata({
    title: `${destinasi.nama}: ${destinasi.kategori} di ${DESA_LABEL[destinasi.desa]}`,
    description: destinasi.deskripsi,
    path: `/destinasi/${destinasi.desa}/${destinasi.slug}`,
  });
}

export default async function DestinasiDetailPage({
  params,
}: DestinasiPageProps) {
  const { desa, slug } = await params;
  const destinasi = destinasiList.find(
    (d) => d.desa === desa && d.slug === slug,
  );
  if (!destinasi) notFound();

  const desaProfil = desaList.find((d) => d.slug === destinasi.desa);
  const foto = DESTINASI_PHOTOS[destinasi.slug];
  const fotoDetail = DESTINASI_PHOTOS_SECONDARY[destinasi.slug];
  const { icon: KategoriIcon } = KATEGORI_STYLES[destinasi.kategori];

  const destinasiLain = destinasiList
    .filter((d) => d.desa === destinasi.desa && d.slug !== destinasi.slug)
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
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(touristAttractionSchema(destinasi)),
        }}
      />
      {destinasi.faq.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(faqPageSchema(destinasi.faq)),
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
            <Link href="/destinasi" className="transition-colors hover:text-dark-800">
              Destinasi
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              href={`/destinasi/${destinasi.desa}`}
              className="transition-colors hover:text-dark-800"
            >
              {DESA_LABEL[destinasi.desa]}
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-dark-800">{destinasi.nama}</span>
          </nav>

          <div className="mt-6">
            <Badge kategori={destinasi.kategori} />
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
                <p className="text-caption tracking-wide text-cream-500 uppercase">Jam Buka</p>
                <p className="mt-1 text-sm font-medium text-dark-800">{destinasi.jamBuka}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Ticket className="mt-0.5 size-5 shrink-0 text-gold-600" strokeWidth={2} aria-hidden="true" />
              <div>
                <p className="text-caption tracking-wide text-cream-500 uppercase">Tiket Masuk</p>
                <p className="mt-1 text-sm font-medium text-dark-800">
                  {formatHarga(destinasi.hargaTiket)}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 size-5 shrink-0 text-gold-600" strokeWidth={2} aria-hidden="true" />
              <div>
                <p className="text-caption tracking-wide text-cream-500 uppercase">Desa</p>
                <p className="mt-1 text-sm font-medium text-dark-800">
                  {DESA_LABEL[destinasi.desa]}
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
            <SectionRule ornament="divider-horizontal-2" label="Kenapa Kesini" />
            <h2 className="mt-6 font-display text-display text-dark-900">
              Yang Bikin {destinasi.nama} Layak Disinggahi
            </h2>

            <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {destinasi.highlight.map((item, index) => (
                <RevealOnView key={item} variant="fade-up" delayMs={index * 80}>
                  <li className="flex gap-4">
                    <span className="mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-dark-900 text-gold-400">
                      <KategoriIcon className="size-4" strokeWidth={2} aria-hidden="true" />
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
              <SectionRule ornament="divider-horizontal" label="Tips Berkunjung" />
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
                  Belum ada tips khusus untuk destinasi ini. Konfirmasi kondisi
                  terkini ke warga atau pengelola setempat sebelum berangkat.
                </p>
              )}
            </div>

            <RevealOnView
              variant="fade-up"
              delayMs={100}
              className="rounded-[4px] border border-cream-200 bg-cream-100 p-8"
            >
              <p className="text-caption tracking-[0.2em] text-cream-500 uppercase">
                Lokasi
              </p>
              <p className="mt-3 text-sm leading-relaxed text-dark-700">
                {destinasi.nama} berada di Desa {DESA_LABEL[destinasi.desa]},
                Kecamatan Petang, Kabupaten Badung, Bali.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Button
                  href={googleMapsDirectionsUrl(destinasi.koordinat)}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  size="md"
                  iconLeft={<MapPin className="size-4" aria-hidden="true" />}
                >
                  Buka Rute di Google Maps
                </Button>
                <Button href="/peta" variant="secondary" size="md">
                  Lihat Peta Kawasan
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
            <SectionRule ornament="divider-horizontal" label="Tanya Jawab" />
            <h2 className="mt-6 font-display text-display text-dark-900">
              Pertanyaan yang Sering Muncul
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
              <SectionRule ornament="divider-horizontal" label="Selengkapnya" />
              <h2 className="mt-6 font-display text-display text-dark-900">
                Destinasi Lain di {DESA_LABEL[destinasi.desa]}
              </h2>
            </div>
            {desaProfil && (
              <Link
                href={`/desa/${desaProfil.slug}`}
                className="text-sm font-semibold text-dark-900 underline decoration-gold-400 decoration-2 underline-offset-4"
              >
                Profil Desa {DESA_LABEL[destinasi.desa]} →
              </Link>
            )}
          </div>

          {destinasiLain.length > 0 ? (
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {destinasiLain.map((item, index) => {
                const itemFoto = DESTINASI_PHOTOS[item.slug];
                return (
                  <RevealOnView key={item.id} variant="fade-up" delayMs={index * 80}>
                    <Link href={`/destinasi/${item.desa}/${item.slug}`} className="block h-full">
                      <Card variant="destinasi" destinasi={item} gambar={itemFoto} />
                    </Link>
                  </RevealOnView>
                );
              })}
            </div>
          ) : (
            <p className="mt-12 text-sm text-cream-500">
              Ini satu-satunya destinasi yang tercatat untuk desa ini saat ini.
            </p>
          )}

          <div className={cn("mt-16 flex justify-center")}>
            <Button href={`/destinasi/${destinasi.desa}`} variant="primary" size="lg">
              Lihat Semua Destinasi {DESA_LABEL[destinasi.desa]}
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
