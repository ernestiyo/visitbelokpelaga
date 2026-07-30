import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Ornamen } from "@/components/ui/Ornamen";
import { RevealOnView } from "@/components/ui/RevealOnView";
import { ScrollDrift } from "@/components/ui/ScrollDrift";
import { SectionRule } from "@/components/ui/SectionRule";
import { desaList } from "@/data/desa";
import type { KategoriDestinasi } from "@/data/destinasi";
import { destinasiList } from "@/data/destinasi";
import { DESTINASI_PHOTOS } from "@/lib/legacyPhotos";
import { generatePageMetadata } from "@/lib/metadata";

interface DesaDestinasiPageProps {
  params: Promise<{ desa: string }>;
}

const KATEGORI_ORDER: KategoriDestinasi[] = [
  "Alam",
  "Petualangan",
  "Budaya",
  "Religi",
  "Panorama",
  "Agro",
];

function formatKetinggian(minMdpl: number, maxMdpl: number): string {
  return minMdpl === maxMdpl ? `${minMdpl} mdpl` : `${minMdpl}-${maxMdpl} mdpl`;
}

export function generateStaticParams() {
  return desaList.map((desa) => ({ desa: desa.slug }));
}

export async function generateMetadata({
  params,
}: DesaDestinasiPageProps): Promise<Metadata> {
  const { desa: desaSlug } = await params;
  const desa = desaList.find((d) => d.slug === desaSlug);
  if (!desa) return {};

  const jumlahDestinasi = destinasiList.filter((d) => d.desa === desa.slug).length;

  return generatePageMetadata({
    title: `Destinasi Wisata ${desa.nama}`,
    description: `${jumlahDestinasi} destinasi wisata di ${desa.nama}, Kecamatan Petang, Bali: dari alam, budaya, hingga agrowisata di ketinggian ${formatKetinggian(desa.ketinggian.minMdpl, desa.ketinggian.maxMdpl)}.`,
    path: `/destinasi/${desa.slug}`,
  });
}

export default async function DesaDestinasiPage({
  params,
}: DesaDestinasiPageProps) {
  const { desa: desaSlug } = await params;
  const desa = desaList.find((d) => d.slug === desaSlug);
  if (!desa) notFound();

  const otherDesa = desaList.find((d) => d.slug !== desa.slug);
  const desaDestinasi = destinasiList.filter((d) => d.desa === desa.slug);

  const kategoriGroups = KATEGORI_ORDER.map((kategori) => ({
    kategori,
    items: desaDestinasi.filter((d) => d.kategori === kategori),
  })).filter((group) => group.items.length > 0);

  return (
    <>
      {/* A) Opener — kanvas cream */}
      <section className="relative overflow-hidden bg-cream-50 px-5 py-16 md:px-8 lg:px-16 lg:py-24">
        <div className="pointer-events-none absolute -top-10 right-0 z-0 hidden h-56 w-56 translate-x-1/4 text-gold-500/10 lg:block xl:h-72 xl:w-72">
          <ScrollDrift rotate={65} y={60} className="h-full w-full">
            <Ornamen name="mandala-simple" className="h-full w-full" />
          </ScrollDrift>
        </div>

        <div className="relative mx-auto max-w-6xl">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-cream-500">
            <Link href="/destinasi" className="transition-colors hover:text-dark-800">
              Destinasi
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-dark-800">{desa.nama}</span>
          </nav>

          <SectionRule
            ornament="divider-horizontal-wide"
            label={`${desaDestinasi.length} Destinasi`}
            className="mt-6"
          />
          <h1 className="mt-6 max-w-3xl font-display text-display text-dark-900">
            Destinasi Wisata {desa.nama}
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
            href={`/desa/${desa.slug}`}
            className="mt-6 inline-block text-sm font-semibold text-dark-900 underline decoration-gold-400 decoration-2 underline-offset-4"
          >
            Lihat Profil Desa {desa.nama} →
          </Link>
        </div>
      </section>

      {/* B) Grid destinasi per kategori — cream/cream-100 berselang */}
      {kategoriGroups.map((group, groupIndex) => (
        <section
          key={group.kategori}
          className={`relative overflow-hidden px-5 py-16 md:px-8 lg:px-16 lg:py-24 ${
            groupIndex % 2 === 0 ? "bg-cream-100" : "bg-cream-50"
          }`}
        >
          {groupIndex === 0 && (
            <div className="pointer-events-none absolute top-1/3 left-0 z-0 hidden h-72 w-72 -translate-x-1/3 text-dark-900/5 lg:block xl:h-96 xl:w-96">
              <ScrollDrift rotate={30} y={80} scale={0.1} className="h-full w-full">
                <Ornamen name="barong-complex" className="h-full w-full" />
              </ScrollDrift>
            </div>
          )}

          <div className="relative mx-auto max-w-6xl">
            <SectionRule ornament="divider-horizontal" label={group.kategori} />
            <h2 className="mt-6 font-display text-title text-dark-900 sm:text-display">
              {group.items.length} Destinasi {group.kategori}
            </h2>

            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {group.items.map((destinasi, index) => {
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
          </div>
        </section>
      ))}

      {/* C) Lanjut ke desa lain + peta — kanvas cream */}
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
                Lanjutkan ke {otherDesa.nama}
              </h2>
              <p className="mt-4 text-lg text-cream-500">{otherDesa.deskripsi}</p>
            </>
          )}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            {otherDesa && (
              <Button href={`/destinasi/${otherDesa.slug}`} variant="primary" size="lg">
                Destinasi {otherDesa.nama}
              </Button>
            )}
            <Button href="/peta" variant="secondary" size="lg">
              Buka Peta Kawasan
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
