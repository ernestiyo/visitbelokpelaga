import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { CountUp } from "@/components/ui/CountUp";
import { Ornamen } from "@/components/ui/Ornamen";
import { RevealOnView } from "@/components/ui/RevealOnView";
import { ScrollDrift } from "@/components/ui/ScrollDrift";
import { SectionRule } from "@/components/ui/SectionRule";
import { desaList } from "@/data/desa";
import { destinasiList } from "@/data/destinasi";
import { DESTINASI_PHOTOS } from "@/lib/legacyPhotos";
import { generatePageMetadata } from "@/lib/metadata";

export const metadata: Metadata = generatePageMetadata({
  title: "Destinasi Wisata Pelaga & Belok/Sidan",
  description:
    "Jelajahi seluruh destinasi wisata Desa Pelaga dan Belok/Sidan, Kecamatan Petang, Bali: air terjun, pura, jalur trekking, hingga kebun kopi dan asparagus.",
  path: "/destinasi",
});

function sortDestinasi<T extends { slug: string; highlight: string[] }>(list: T[]): T[] {
  return [...list].sort((a, b) => {
    const highlightDiff = b.highlight.length - a.highlight.length;
    if (highlightDiff !== 0) return highlightDiff;
    const aHasPhoto = DESTINASI_PHOTOS[a.slug] ? 1 : 0;
    const bHasPhoto = DESTINASI_PHOTOS[b.slug] ? 1 : 0;
    return bHasPhoto - aHasPhoto;
  });
}

export default function DestinasiIndexPage() {
  return (
    <>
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
          <SectionRule ornament="divider-horizontal-wide" label="Destinasi" />
          <h1 className="mt-6 max-w-3xl font-display text-display text-dark-900">
            Dari Air Terjun Hingga Ladang Bunga
          </h1>
          <div className="relative mt-6 max-w-2xl pl-6">
            <div className="pointer-events-none absolute top-1 left-0 z-0 hidden h-full w-3 text-gold-400/25 lg:block">
              <ScrollDrift y={20} className="h-full w-full">
                <Ornamen name="divider-vertical" className="h-full w-full" />
              </ScrollDrift>
            </div>
            <p className="relative text-lg leading-relaxed text-cream-500">
              {destinasiList.length} destinasi tersebar di dua desa dataran
              tinggi Kecamatan Petang — mulai dari air terjun tersembunyi dan
              pura tertinggi di Bali, hingga kebun kopi dan hamparan bunga
              gumitir.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-2 gap-x-8 gap-y-8 border-t border-cream-200 pt-10 sm:grid-cols-3">
            {desaList.map((desa, index) => {
              const jumlah = destinasiList.filter((d) => d.desa === desa.slug).length;
              return (
                <RevealOnView key={desa.slug} variant="fade-up" delayMs={index * 80}>
                  <p className="font-display text-4xl text-dark-900 sm:text-5xl">
                    <CountUp value={jumlah} className="tabular-nums" />
                  </p>
                  <p className="mt-1 text-sm text-cream-500">Destinasi {desa.nama}</p>
                  <SectionRule ornament="divider-horizontal" className="mt-3" />
                </RevealOnView>
              );
            })}
            <RevealOnView variant="fade-up" delayMs={160}>
              <p className="font-display text-4xl text-dark-900 sm:text-5xl">
                <CountUp value={destinasiList.length} className="tabular-nums" />
              </p>
              <p className="mt-1 text-sm text-cream-500">Total Destinasi</p>
              <SectionRule ornament="divider-horizontal" className="mt-3" />
            </RevealOnView>
          </div>
        </div>
      </section>

      {/* B) Grid per desa — cream-100/cream berselang */}
      {desaList.map((desa, desaIndex) => {
        const desaDestinasi = sortDestinasi(destinasiList.filter((d) => d.desa === desa.slug));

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
                  <SectionRule ornament="divider-horizontal" label={`${desaDestinasi.length} Destinasi`} />
                  <h2 className="mt-6 font-display text-display text-dark-900">
                    {desa.nama}
                  </h2>
                </div>
                <Link
                  href={`/destinasi/${desa.slug}`}
                  className="text-sm font-semibold text-dark-900 underline decoration-gold-400 decoration-2 underline-offset-4"
                >
                  Lihat Semua Destinasi {desa.nama} →
                </Link>
              </div>

              <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {desaDestinasi.slice(0, 6).map((destinasi, index) => {
                  const foto = DESTINASI_PHOTOS[destinasi.slug];
                  return (
                    <RevealOnView key={destinasi.id} variant="fade-up" delayMs={(index % 3) * 80}>
                      <Link href={`/destinasi/${destinasi.desa}/${destinasi.slug}`} className="block h-full">
                        <Card variant="destinasi" destinasi={destinasi} gambar={foto} />
                      </Link>
                    </RevealOnView>
                  );
                })}
              </div>

              {desaDestinasi.length > 6 && (
                <div className="mt-10 flex justify-center">
                  <Button href={`/destinasi/${desa.slug}`} variant="secondary" size="md">
                    +{desaDestinasi.length - 6} Destinasi Lainnya di {desa.nama}
                  </Button>
                </div>
              )}
            </div>
          </section>
        );
      })}

      {/* C) CTA — kanvas cream */}
      <section className="relative overflow-hidden bg-cream-50 px-5 py-24 text-center md:px-8 lg:px-16">
        <div className="pointer-events-none absolute top-1/2 left-1/2 z-0 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 text-gold-500/10">
          <ScrollDrift rotate={100} scale={0.2} className="h-full w-full">
            <Ornamen name="mandala-simple" className="h-full w-full" />
          </ScrollDrift>
        </div>

        <div className="relative mx-auto max-w-2xl">
          <SectionRule ornament="divider-horizontal-wide" className="mx-auto justify-center" />
          <h2 className="mt-8 font-display text-display text-dark-900">
            Susun Rute Kunjunganmu di Peta
          </h2>
          <p className="mt-4 text-lg text-cream-500">
            Lihat sebaran seluruh destinasi, kuliner, dan tempat menginap
            dalam satu peta kawasan Pelaga dan Belok/Sidan.
          </p>
          <div className="mt-8 flex justify-center">
            <Button href="/peta" variant="primary" size="lg">
              Buka Peta Kawasan
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
