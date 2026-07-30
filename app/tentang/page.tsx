import { AtSign } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { CountUp } from "@/components/ui/CountUp";
import { Ornamen } from "@/components/ui/Ornamen";
import { RevealOnView } from "@/components/ui/RevealOnView";
import { ScrollDrift } from "@/components/ui/ScrollDrift";
import { SectionRule } from "@/components/ui/SectionRule";
import { desaList } from "@/data/desa";
import { timList } from "@/data/tim";
import { generatePageMetadata } from "@/lib/metadata";

const LOGO_UGM = {
  src: "/images/logo/logo-ugm.png",
  alt: "Logo Universitas Gadjah Mada",
  width: 1044,
  height: 1084,
};
const LOGO_KKN_PPM_UGM = {
  src: "/images/logo/logo-kkn-ppm-ugm.png",
  alt: "Logo KKN-PPM UGM",
  width: 3451,
  height: 3471,
};
const LOGO_BELOK_KE_PELAGA = {
  src: "/images/logo/logo-belokkepelaga.png",
  alt: "Logo tim Belok ke Pelaga",
  width: 9911,
  height: 4812,
};

const LOGO_LIST = [LOGO_UGM, LOGO_KKN_PPM_UGM, LOGO_BELOK_KE_PELAGA];

export const metadata: Metadata = generatePageMetadata({
  title: "Tentang Kami",
  description:
    "visitbelokpelaga.com dibuat oleh 30 mahasiswa KKN-PPM UGM Periode II 2026 untuk Desa Wisata Pelaga dan Belok/Sidan, Kecamatan Petang, Kabupaten Badung, Bali.",
  path: "/tentang",
});

function isKontributor(anggota: (typeof timList)[number]): boolean {
  return Boolean(anggota.kontribusiWebsite);
}

const kontributor = timList
  .filter(isKontributor)
  .sort((a, b) => (a.prioritasWebsite ?? 99) - (b.prioritasWebsite ?? 99));
const pendukung = timList.filter((anggota) => !isKontributor(anggota));

const jumlahProdi = new Set(timList.map((anggota) => anggota.prodi)).size;
const jumlahFakultas = new Set(timList.map((anggota) => anggota.fakultas)).size;

export default function TentangPage() {
  return (
    <>
      {/* A) Opener — kanvas cream */}
      <section className="relative overflow-hidden bg-cream-50 px-5 py-16 md:px-8 lg:px-16 lg:py-24">
        <div className="pointer-events-none absolute bottom-0 left-0 z-0 h-24 w-24 -translate-x-4 translate-y-4 text-dark-900/8">
          <RevealOnView variant="fade-float" className="h-full w-full">
            <ScrollDrift rotate={-45} className="h-full w-full">
              <Ornamen name="corner-accent" className="h-full w-full" />
            </ScrollDrift>
          </RevealOnView>
        </div>

        <div className="relative mx-auto max-w-6xl">
          <SectionRule ornament="divider-horizontal-wide" label="Tentang Kami" />

          <div className="mt-6 grid gap-10 lg:grid-cols-[3fr_2fr] lg:items-start lg:gap-16">
            <div>
              <h1 className="max-w-3xl font-display text-display text-dark-900">
                Dibuat oleh Mahasiswa, untuk Desa
              </h1>
              <div className="relative mt-6 max-w-2xl pl-6">
                <div className="pointer-events-none absolute top-1 left-0 z-0 hidden h-full w-3 text-gold-400/25 lg:block">
                  <ScrollDrift y={20} className="h-full w-full">
                    <Ornamen name="divider-vertical" className="h-full w-full" />
                  </ScrollDrift>
                </div>
                <p className="relative text-lg leading-relaxed text-cream-500">
                  visitbelokpelaga.com lahir dari KKN-PPM UGM Periode II
                  Tahun 2026, program pengabdian masyarakat Universitas
                  Gadjah Mada yang menempatkan mahasiswa lintas program
                  studi di Desa Pelaga dan Desa Belok/Sidan, Kecamatan
                  Petang, Kabupaten Badung, Bali, selama satu periode penuh.
                  Di lapangan, unit ini dikenal sebagai{" "}
                  <span className="text-dark-900">Belok ke Pelaga</span>.
                </p>
              </div>
            </div>

            <RevealOnView
              variant="scale-in"
              durationMs={900}
              className="mx-auto w-full max-w-[20rem] sm:max-w-[24rem] lg:mx-0 lg:max-w-none"
            >
              <ScrollDrift y={18} rotate={3} className="h-full w-full">
                <div className="group relative -rotate-2 rounded-[2rem] border-2 border-dark-900 bg-cream-50 p-6 shadow-[0_24px_60px_-24px_rgba(8,25,16,0.35)] transition-transform duration-500 ease-out hover:rotate-0 hover:scale-[1.03] sm:p-9">
                  <div className="pointer-events-none absolute -top-3 -right-3 h-6 w-6 rounded-full border-2 border-dark-900 bg-gold-400" />
                  <Image
                    src={LOGO_BELOK_KE_PELAGA.src}
                    alt={LOGO_BELOK_KE_PELAGA.alt}
                    width={LOGO_BELOK_KE_PELAGA.width}
                    height={LOGO_BELOK_KE_PELAGA.height}
                    className="h-auto w-full object-contain"
                    priority
                  />
                </div>
              </ScrollDrift>
            </RevealOnView>
          </div>

          <div className="mt-14 grid grid-cols-2 gap-x-8 gap-y-10 border-t border-cream-200 pt-10 sm:grid-cols-4">
            {[
              { value: timList.length, suffix: "Mahasiswa" },
              { value: jumlahProdi, suffix: "Program Studi" },
              { value: jumlahFakultas, suffix: "Fakultas" },
              { value: desaList.length, suffix: "Desa Dampingan" },
            ].map((stat, index) => (
              <RevealOnView key={stat.suffix} variant="fade-up" delayMs={index * 80}>
                <p className="font-display text-4xl text-dark-900 sm:text-5xl">
                  <CountUp value={stat.value} className="tabular-nums" />
                </p>
                <p className="mt-1 text-sm text-cream-500">{stat.suffix}</p>
              </RevealOnView>
            ))}
          </div>
        </div>
      </section>

      {/* B) Kontributor website — kanvas cream-100, list editorial dengan ordinal */}
      <section className="relative overflow-hidden bg-cream-100 px-5 py-16 md:px-8 lg:px-16 lg:py-24">
        <div className="pointer-events-none absolute top-1/3 right-0 z-0 hidden h-72 w-72 translate-x-1/3 text-dark-900/5 lg:block xl:h-96 xl:w-96">
          <ScrollDrift rotate={-30} y={80} scale={0.1} className="h-full w-full">
            <Ornamen name="barong-complex" className="h-full w-full" />
          </ScrollDrift>
        </div>

        <div className="relative mx-auto max-w-6xl">
          <SectionRule ornament="divider-horizontal" label="Kontributor Website" />
          <h2 className="mt-6 font-display text-display text-dark-900">
            Yang Membangun Website Ini
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-cream-500">
            {kontributor.length} dari {timList.length} mahasiswa unit ini
            punya program kerja atau peran konsultasi yang secara langsung
            membentuk visitbelokpelaga.com: dari riset konten, desain, hingga
            pengembangan teknisnya.
          </p>

          <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {kontributor.map((anggota, index) => {
              const ordinal = String(index + 1).padStart(2, "0");
              return (
                <RevealOnView
                  key={anggota.nama}
                  variant="fade-up"
                  delayMs={(index % 3) * 80}
                  className="border-t border-cream-200 pt-6"
                >
                  <span className="font-display text-3xl leading-none text-dark-900/10">
                    {ordinal}
                  </span>
                  <h3 className="mt-3 font-display text-lg text-dark-900">
                    {anggota.nama}
                  </h3>
                  <p className="mt-1 text-caption tracking-wide text-cream-500 uppercase">
                    {anggota.prodi} · {anggota.fakultas}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-cream-500">
                    {anggota.kontribusiWebsite}
                  </p>
                </RevealOnView>
              );
            })}
          </div>
        </div>
      </section>

      {/* C) Tim pendukung — kanvas cream, panel asimetris */}
      <section className="relative overflow-hidden bg-cream-50 px-5 py-16 md:px-8 lg:px-16 lg:py-24">
        <div className="pointer-events-none absolute top-1/2 left-0 z-0 hidden h-72 w-72 -translate-x-1/3 -translate-y-1/2 text-gold-500/15 lg:block xl:h-96 xl:w-96">
          <ScrollDrift rotate={90} y={80} className="h-full w-full">
            <Ornamen name="mandala-lotus" className="h-full w-full" />
          </ScrollDrift>
        </div>

        <div className="relative mx-auto max-w-6xl">
          <SectionRule ornament="divider-horizontal-2" label="Satu Unit, Satu Tujuan" />

          <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_2fr] lg:items-start lg:gap-16">
            <RevealOnView variant="fade-up">
              <h2 className="font-display text-title text-dark-900 sm:text-display">
                Seluruh Tim Belok ke Pelaga KKN-PPM UGM Periode II 2026
              </h2>
              <p className="mt-5 text-base leading-relaxed text-cream-500">
                Di luar {kontributor.length} nama di atas, ada{" "}
                {pendukung.length} mahasiswa lain yang menjalankan puluhan
                program kerja lintas bidang di Pelaga dan Belok/Sidan: dari
                Saintek, Medika, Agro, hingga Soshum. Merekalah
                yang membuat desa-desa ini benar-benar hidup di lapangan,
                jauh sebelum website ini ada untuk menceritakannya.
              </p>
            </RevealOnView>

            <RevealOnView variant="fade-up" delayMs={100}>
              <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
                {pendukung.map((anggota) => (
                  <div
                    key={anggota.nama}
                    className="border-l-2 border-cream-200 pl-4"
                  >
                    <p className="font-display text-base text-dark-900">
                      {anggota.nama}
                    </p>
                    <p className="mt-0.5 text-caption text-cream-500">
                      {anggota.prodi} · {anggota.fakultas}
                    </p>
                  </div>
                ))}
              </div>
            </RevealOnView>
          </div>
        </div>
      </section>

      {/* D) Tentang program — kanvas cream-100, penutup */}
      <section className="relative overflow-hidden bg-cream-100 px-5 py-16 md:px-8 lg:px-16 lg:py-24">
        <div className="pointer-events-none absolute right-0 bottom-0 h-32 w-32 translate-x-6 translate-y-6 rotate-180 text-dark-900/10">
          <RevealOnView variant="slide-left" className="h-full w-full">
            <ScrollDrift rotate={70} className="h-full w-full">
              <Ornamen name="corner-accent" className="h-full w-full" />
            </ScrollDrift>
          </RevealOnView>
        </div>

        <div className="relative mx-auto max-w-3xl text-center">
          <SectionRule
            ornament="divider-horizontal"
            label=""
            className="mx-auto justify-center"
          />
          <h2 className="mt-6 font-display text-title text-dark-900 sm:text-display">
            KKN-PPM UGM Periode II 2026
          </h2>
          <p className="mt-5 text-base leading-relaxed text-cream-500 sm:text-lg">
            KKN-PPM (Kuliah Kerja Nyata–Pembelajaran Pemberdayaan Masyarakat)
            adalah program pengabdian masyarakat wajib bagi mahasiswa S1
            Universitas Gadjah Mada. Pada Periode II Tahun 2026, unit ini
            ditempatkan di Desa Pelaga dan Desa Belok/Sidan, dua desa yang
            saling terhubung lewat Jembatan Tukad Bangkung, dan menjadi fokus
            program selama satu periode KKN penuh. Di lapangan dan di dunia
            maya, unit ini dikenal sebagai{" "}
            <span className="text-dark-900">Belok ke Pelaga</span>.
          </p>

          <a
            href="https://www.instagram.com/belokkepelaga"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-dark-800 underline decoration-gold-500 decoration-2 underline-offset-4 transition-colors hover:text-gold-600"
          >
            <AtSign className="h-4 w-4" aria-hidden="true" />
            belokkepelaga di Instagram
          </a>

          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <Button href="/desa/pelaga" variant="secondary" size="lg">
              Jelajahi Pelaga
            </Button>
            <Button href="/desa/belok-sidan" variant="secondary" size="lg">
              Jelajahi Belok/Sidan
            </Button>
          </div>

          <div className="mt-14 flex flex-wrap items-center justify-center gap-x-12 gap-y-8 border-t border-cream-200 pt-10">
            {LOGO_LIST.map((logo) => (
              <Image
                key={logo.src}
                src={logo.src}
                alt={logo.alt}
                width={logo.width}
                height={logo.height}
                className="h-14 w-auto object-contain opacity-90 transition-opacity hover:opacity-100 sm:h-16"
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
