import { Bus, Car, CircleCheck, Plane, Wifi } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { Metadata } from "next";
import { AktivitasCard } from "@/components/sections/panduan/AktivitasCard";
import { ItineraryTimeline } from "@/components/sections/panduan/ItineraryTimeline";
import { Button } from "@/components/ui/Button";
import { Ornamen } from "@/components/ui/Ornamen";
import { RevealOnView } from "@/components/ui/RevealOnView";
import { ScrollDrift } from "@/components/ui/ScrollDrift";
import { SectionRule } from "@/components/ui/SectionRule";
import type { IkonAkses } from "@/data/panduan";
import {
  aksesibilitasList,
  aktivitasList,
  barangBawaanList,
  itineraryList,
  konektivitasParagraf,
  tipsPraktisList,
} from "@/data/panduan";
import { generatePageMetadata } from "@/lib/metadata";

export const metadata: Metadata = generatePageMetadata({
  title: "Panduan Berkunjung Pelaga & Belok/Sidan",
  description:
    "Panduan praktis merencanakan perjalanan ke Desa Pelaga dan Belok/Sidan — aksesibilitas, ragam aktivitas, tips lapangan, contoh itinerary, dan barang bawaan.",
  path: "/panduan",
});

const AKSES_ICON: Record<IkonAkses, LucideIcon> = {
  pesawat: Plane,
  bus: Bus,
  mobil: Car,
};

export default function PanduanPage() {
  const [itinerary2d1n, itineraryHalfDay, itinerarySepeda] = itineraryList;

  return (
    <>
      {/* A) Opener — kanvas cream */}
      <section className="relative overflow-hidden bg-cream-50 px-5 py-16 md:px-8 lg:px-16 lg:py-24">
        <div className="pointer-events-none absolute -top-10 right-0 z-0 hidden h-56 w-56 translate-x-1/4 text-gold-500/10 lg:block xl:h-72 xl:w-72">
          <ScrollDrift rotate={-50} y={60} className="h-full w-full">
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
          <SectionRule ornament="divider-horizontal-wide" label="Panduan" />
          <h1 className="mt-6 max-w-3xl font-display text-display text-dark-900">
            Rencanakan Perjalananmu
          </h1>
          <div className="relative mt-4 max-w-2xl pl-6">
            <div className="pointer-events-none absolute top-1 left-0 z-0 hidden h-full w-3 text-gold-400/25 lg:block">
              <ScrollDrift y={20} className="h-full w-full">
                <Ornamen name="divider-vertical" className="h-full w-full" />
              </ScrollDrift>
            </div>
            <p className="relative text-lg leading-relaxed text-cream-500">
              Cara menuju Pelaga dan Belok/Sidan, ragam aktivitas yang bisa
              dijalani, tips lapangan, hingga contoh itinerary siap pakai —
              supaya perjalananmu ke dataran tinggi Petang lebih mudah
              direncanakan.
            </p>
          </div>
        </div>
      </section>

      {/* B) Aksesibilitas — kanvas cream-100, baris asimetris */}
      <section className="relative overflow-hidden bg-cream-100 px-5 py-16 md:px-8 lg:px-16 lg:py-24">
        <div className="pointer-events-none absolute top-1/3 right-0 z-0 hidden h-72 w-72 translate-x-1/3 text-dark-900/5 lg:block xl:h-96 xl:w-96">
          <ScrollDrift rotate={-30} y={80} scale={0.1} className="h-full w-full">
            <Ornamen name="barong-face" className="h-full w-full" />
          </ScrollDrift>
        </div>

        <div className="relative mx-auto max-w-6xl">
          <div className="grid gap-8 lg:grid-cols-[1fr_2fr] lg:items-start">
            <div>
              <SectionRule ornament="divider-horizontal-2" label="Aksesibilitas" />
              <h2 className="mt-6 font-display text-display text-dark-900">
                Cara Menuju Kesini
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-cream-500">
                Desa Pelaga dan Belok/Sidan terhubung lewat jaringan jalan
                kabupaten dan provinsi — bisa diakses dengan kendaraan
                pribadi maupun kendaraan pariwisata dari tiga titik masuk
                utama Bali.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-3">
              {aksesibilitasList.map((akses, index) => {
                const Icon = AKSES_ICON[akses.ikon];
                return (
                  <RevealOnView key={akses.id} variant="fade-up" delayMs={index * 100}>
                    <div className="flex h-full flex-col rounded-[4px] border border-cream-200 bg-cream-50 p-5">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-dark-900 text-cream-50">
                        <Icon size={18} strokeWidth={2} aria-hidden="true" />
                      </span>
                      <h3 className="mt-4 font-display text-lg text-dark-900">
                        {akses.asal}
                      </h3>
                      <p className="mt-1 text-sm font-semibold tracking-wide text-gold-600 uppercase">
                        {akses.durasi}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-cream-500">
                        {akses.rekomendasiTransportasi}
                      </p>
                    </div>
                  </RevealOnView>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* C) Ragam Pengalaman — kanvas cream */}
      <section className="relative overflow-hidden bg-cream-50 px-5 py-16 md:px-8 lg:px-16 lg:py-24">
        <div className="pointer-events-none absolute top-10 left-0 z-0 hidden h-32 w-8 -translate-x-2 text-gold-400/20 lg:block">
          <ScrollDrift y={50} className="h-full w-full">
            <Ornamen name="lines-vertical" className="h-full w-full" />
          </ScrollDrift>
        </div>

        <div className="relative mx-auto max-w-6xl">
          <SectionRule ornament="divider-horizontal" label="Ragam Pengalaman" />
          <h2 className="mt-6 font-display text-display text-dark-900">
            Aktivitas Lintas Desa
          </h2>
          <p className="mt-4 max-w-2xl text-cream-500">
            Empat cara menjelajah yang menyatukan beberapa destinasi
            sekaligus — pilih sesuai stamina dan minat, atau gabungkan
            beberapa dalam satu perjalanan.
          </p>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {aktivitasList.map((aktivitas, index) => (
              <RevealOnView key={aktivitas.id} variant="fade-up" delayMs={index * 80}>
                <AktivitasCard aktivitas={aktivitas} />
              </RevealOnView>
            ))}
          </div>
        </div>
      </section>

      {/* D) Tips & Trik — kanvas cream-100 */}
      <section className="relative overflow-hidden bg-cream-100 px-5 py-16 md:px-8 lg:px-16 lg:py-24">
        <div className="pointer-events-none absolute bottom-0 right-0 z-0 hidden h-72 w-72 translate-x-1/3 translate-y-1/4 text-gold-500/15 lg:block xl:h-96 xl:w-96">
          <ScrollDrift rotate={90} y={80} className="h-full w-full">
            <Ornamen name="mandala-lotus" className="h-full w-full" />
          </ScrollDrift>
        </div>

        <div className="relative mx-auto max-w-6xl">
          <SectionRule ornament="divider-horizontal-2" label="Tips & Trik" />
          <h2 className="mt-6 font-display text-display text-dark-900">
            Sebelum Berangkat
          </h2>

          <ol className="mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2">
            {tipsPraktisList.map((tips, index) => {
              const ordinal = String(index + 1).padStart(2, "0");
              return (
                <RevealOnView key={tips.id} variant="fade-up" delayMs={index * 60}>
                  <li className="flex gap-4">
                    <span className="shrink-0 font-display text-3xl text-dark-900/15">
                      {ordinal}
                    </span>
                    <div>
                      <h3 className="font-semibold text-dark-900">{tips.judul}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-cream-500">
                        {tips.deskripsi}
                      </p>
                    </div>
                  </li>
                </RevealOnView>
              );
            })}
          </ol>
        </div>
      </section>

      {/* E) Contoh Itinerary — kanvas cream */}
      <section className="relative overflow-hidden bg-cream-50 px-5 py-16 md:px-8 lg:px-16 lg:py-24">
        <div className="pointer-events-none absolute top-1/2 left-1/2 z-0 hidden h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 text-dark-900/4 xl:block">
          <ScrollDrift scale={0.1} rotate={-10} className="h-full w-full">
            <Ornamen name="barong-complex" className="h-full w-full" />
          </ScrollDrift>
        </div>

        <div className="relative mx-auto max-w-6xl">
          <SectionRule ornament="divider-horizontal-wide" label="Pola Perjalanan" />
          <h2 className="mt-6 font-display text-display text-dark-900">
            Contoh Itinerary
          </h2>
          <p className="mt-4 max-w-2xl text-cream-500">
            Tiga rute siap pakai dari guidebook NEWA Tourism (Nature,
            Education, Wellness, Adventure) — tinggal ikuti atau sesuaikan
            dengan waktu yang kamu punya.
          </p>

          <div className="mt-14 grid gap-16 lg:grid-cols-2 lg:gap-12">
            <RevealOnView variant="fade-up">
              <ItineraryTimeline itinerary={itinerary2d1n} />
            </RevealOnView>
            <RevealOnView variant="fade-up" delayMs={100}>
              <ItineraryTimeline itinerary={itineraryHalfDay} />
            </RevealOnView>
          </div>

          <div className="mt-16 max-w-xl border-t border-cream-200 pt-14">
            <RevealOnView variant="fade-up">
              <ItineraryTimeline itinerary={itinerarySepeda} />
            </RevealOnView>
          </div>
        </div>
      </section>

      {/* F) Barang Bawaan + Konektivitas — kanvas cream-100, dua kolom asimetris */}
      <section className="relative overflow-hidden bg-cream-100 px-5 py-16 md:px-8 lg:px-16 lg:py-24">
        <div className="pointer-events-none absolute top-4 left-1/2 z-0 hidden h-16 w-6 -translate-x-1/2 text-gold-400/30 lg:block">
          <ScrollDrift y={20} rotate={10} className="h-full w-full">
            <Ornamen name="floral-vertical" className="h-full w-full" />
          </ScrollDrift>
        </div>

        <div className="relative mx-auto max-w-6xl">
          <SectionRule ornament="divider-horizontal" label="Persiapan" />
          <h2 className="mt-6 font-display text-display text-dark-900">
            Barang Bawaan & Konektivitas
          </h2>

          <div className="mt-12 grid gap-16 lg:grid-cols-[2fr_1fr]">
            <div className="grid gap-8 sm:grid-cols-3">
              {barangBawaanList.map((kategori) => (
                <div key={kategori.kategori}>
                  <h3 className="font-display text-lg text-dark-900">
                    {kategori.kategori}
                  </h3>
                  <ul className="mt-3 space-y-2.5">
                    {kategori.item.map((item) => (
                      <li key={item} className="flex gap-2 text-sm text-cream-500">
                        <CircleCheck
                          className="mt-0.5 size-4 shrink-0 text-gold-600"
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="border-t border-cream-200 pt-8 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-8">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-dark-900 text-cream-50">
                <Wifi size={18} strokeWidth={2} aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-display text-lg text-dark-900">
                Sinyal & Wi-Fi
              </h3>
              <div className="mt-3 space-y-3">
                {konektivitasParagraf.map((paragraf, index) => (
                  <p key={index} className="text-sm leading-relaxed text-cream-500">
                    {paragraf}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* G) CTA — kanvas cream */}
      <section className="relative overflow-hidden bg-cream-50 px-5 py-24 text-center md:px-8 lg:px-16">
        <div className="pointer-events-none absolute top-1/2 left-1/2 z-0 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 text-gold-500/10">
          <ScrollDrift rotate={100} scale={0.2} className="h-full w-full">
            <Ornamen name="mandala-simple" className="h-full w-full" />
          </ScrollDrift>
        </div>

        <div className="relative mx-auto max-w-2xl">
          <SectionRule ornament="divider-horizontal-wide" className="mx-auto justify-center" />
          <h2 className="mt-8 font-display text-display text-dark-900">
            Siap Menyusun Rencanamu Sendiri?
          </h2>
          <p className="mt-4 text-lg text-cream-500">
            Lihat semua titik di peta kawasan, jelajahi detail tiap
            destinasi, atau cari kuliner khas yang wajib dicoba di
            perjalananmu.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button href="/peta" variant="primary" size="lg">
              Buka Peta Kawasan
            </Button>
            <Button href="/destinasi" variant="secondary" size="lg">
              Jelajahi Destinasi
            </Button>
            <Button href="/gastronomi" variant="ghost" size="lg">
              Cari Kuliner
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
