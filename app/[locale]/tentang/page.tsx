import { AtSign } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Ornamen } from "@/components/ui/Ornamen";
import { RevealOnView } from "@/components/ui/RevealOnView";
import { ScrollDrift } from "@/components/ui/ScrollDrift";
import { SectionRule } from "@/components/ui/SectionRule";
import { getDictionary } from "@/dictionaries";
import type { AnggotaTim } from "@/data/tim";
import { localizedPath, toLocale } from "@/lib/i18n";
import { generatePageMetadata } from "@/lib/metadata";
import { localizedTimList } from "@/translations/tim.en";

interface TentangPageProps {
  params: Promise<{ locale: string }>;
}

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

const SPONSOR_STRIP = {
  src: "/images/sponsor.png",
  width: 6775,
  height: 919,
};

function isKontributor(anggota: AnggotaTim): boolean {
  return Boolean(anggota.kontribusiWebsite);
}

export async function generateMetadata({ params }: TentangPageProps): Promise<Metadata> {
  const locale = toLocale((await params).locale);

  return generatePageMetadata({
    title: locale === "en" ? "About Us" : "Tentang Kami",
    description:
      locale === "en"
        ? "visitbelokpelaga.com was built by 30 KKN-PPM UGM Period II 2026 students for the Pelaga and Belok/Sidan tourism villages, Kecamatan Petang, Kabupaten Badung, Bali."
        : "visitbelokpelaga.com dibuat oleh 30 mahasiswa KKN-PPM UGM Periode II 2026 untuk Desa Wisata Pelaga dan Belok/Sidan, Kecamatan Petang, Kabupaten Badung, Bali.",
    path: "/tentang",
    locale,
  });
}

export default async function TentangPage({ params }: TentangPageProps) {
  const locale = toLocale((await params).locale);
  const dict = getDictionary(locale);
  const timList = localizedTimList(locale);

  const kontributor = timList
    .filter(isKontributor)
    .sort((a, b) => (a.prioritasWebsite ?? 99) - (b.prioritasWebsite ?? 99));
  const pendukung = timList.filter((anggota) => !isKontributor(anggota));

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
          <SectionRule ornament="divider-horizontal-wide" label={dict.tentang.eyebrow} />

          <div className="mt-6 grid gap-10 lg:grid-cols-[3fr_2fr] lg:items-start lg:gap-16">
            <div>
              <h1 className="max-w-3xl font-display text-display text-dark-900">
                {dict.tentang.h1}
              </h1>
              <div className="relative mt-6 max-w-2xl pl-6">
                <div className="pointer-events-none absolute top-1 left-0 z-0 hidden h-full w-3 text-gold-400/25 lg:block">
                  <ScrollDrift y={20} className="h-full w-full">
                    <Ornamen name="divider-vertical" className="h-full w-full" />
                  </ScrollDrift>
                </div>
                <p className="relative text-lg leading-relaxed text-cream-500">
                  {dict.tentang.introBefore}{" "}
                  <span className="text-dark-900">{dict.tentang.unitHighlight}</span>.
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
        </div>
      </section>

      {/* A2) Sponsor & dukungan — kanvas cream-100, strip logo marquee tak
      berujung (digandakan 2x lalu digeser -50%, lihat .animate-marquee di
      globals.css). Gambar sumber tunggal (public/images/sponsor.png). */}
      <section className="relative overflow-hidden bg-cream-100 px-5 py-16 md:px-8 lg:px-16 lg:py-20">
        <div className="relative mx-auto max-w-6xl">
          <SectionRule ornament="divider-horizontal" label={dict.tentang.sponsorLabel} />
          <RevealOnView variant="fade-up" className="mt-6">
            <h2 className="max-w-2xl font-display text-title text-dark-900 sm:text-display">
              {dict.tentang.sponsorHeading}
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-cream-500">
              {dict.tentang.sponsorParagraph}
            </p>
          </RevealOnView>

          <RevealOnView variant="fade-up" delayMs={120} className="mt-12">
            <div className="relative overflow-hidden py-4 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
              <div className="flex w-max animate-marquee items-center gap-20">
                {[0, 1].map((salinan) => (
                  <Image
                    key={salinan}
                    src={SPONSOR_STRIP.src}
                    alt={
                      salinan === 0
                        ? "Logo sponsor dan mitra pendukung program KKN-PPM UGM Belok ke Pelaga"
                        : ""
                    }
                    aria-hidden={salinan === 1}
                    width={SPONSOR_STRIP.width}
                    height={SPONSOR_STRIP.height}
                    className="h-14 w-auto shrink-0 object-contain sm:h-20"
                    priority={salinan === 0}
                  />
                ))}
              </div>
            </div>
          </RevealOnView>
        </div>
      </section>

      {/* B) Kontributor website — kanvas cream-50, list editorial dengan ordinal */}
      <section className="relative overflow-hidden bg-cream-50 px-5 py-16 md:px-8 lg:px-16 lg:py-24">
        <div className="pointer-events-none absolute top-1/3 right-0 z-0 hidden h-72 w-72 translate-x-1/3 text-dark-900/5 lg:block xl:h-96 xl:w-96">
          <ScrollDrift rotate={-30} y={80} scale={0.1} className="h-full w-full">
            <Ornamen name="barong-complex" className="h-full w-full" />
          </ScrollDrift>
        </div>

        <div className="relative mx-auto max-w-6xl">
          <SectionRule ornament="divider-horizontal" label={dict.tentang.kontributorLabel} />
          <h2 className="mt-6 font-display text-display text-dark-900">
            {dict.tentang.kontributorHeading}
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-cream-500">
            {dict.tentang.kontributorIntro(kontributor.length, timList.length)}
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

      {/* C) Tim pendukung — kanvas cream-100, panel asimetris */}
      <section className="relative overflow-hidden bg-cream-100 px-5 py-16 md:px-8 lg:px-16 lg:py-24">
        <div className="pointer-events-none absolute top-1/2 left-0 z-0 hidden h-72 w-72 -translate-x-1/3 -translate-y-1/2 text-gold-500/15 lg:block xl:h-96 xl:w-96">
          <ScrollDrift rotate={90} y={80} className="h-full w-full">
            <Ornamen name="mandala-lotus" className="h-full w-full" />
          </ScrollDrift>
        </div>

        <div className="relative mx-auto max-w-6xl">
          <SectionRule ornament="divider-horizontal-2" label={dict.tentang.satuUnitLabel} />

          <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_2fr] lg:items-start lg:gap-16">
            <RevealOnView variant="fade-up">
              <h2 className="font-display text-title text-dark-900 sm:text-display">
                {dict.tentang.pendukungHeading}
              </h2>
              <p className="mt-5 text-base leading-relaxed text-cream-500">
                {dict.tentang.pendukungIntro(kontributor.length, pendukung.length)}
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

      {/* D) Tentang program — kanvas cream-50, penutup */}
      <section className="relative overflow-hidden bg-cream-50 px-5 py-16 md:px-8 lg:px-16 lg:py-24">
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
            {dict.tentang.programHeading}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-cream-500 sm:text-lg">
            {dict.tentang.programParagraphBefore}{" "}
            <span className="text-dark-900">{dict.tentang.unitHighlight}</span>.
          </p>

          <a
            href="https://www.instagram.com/belokkepelaga"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-dark-800 underline decoration-gold-500 decoration-2 underline-offset-4 transition-colors hover:text-gold-600"
          >
            <AtSign className="h-4 w-4" aria-hidden="true" />
            {dict.tentang.instagramLabel}
          </a>

          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <Button href={localizedPath("/desa/pelaga", locale)} variant="secondary" size="lg">
              {dict.tentang.jelajahiPelaga}
            </Button>
            <Button href={localizedPath("/desa/belok-sidan", locale)} variant="secondary" size="lg">
              {dict.tentang.jelajahiBelokSidan}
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
