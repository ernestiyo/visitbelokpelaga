import { Cookie, MapPin, Soup } from "lucide-react";
import type { Metadata } from "next";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import { HidanganPhotoCarousel } from "@/components/sections/gastronomi/HidanganPhotoCarousel";
import { Button } from "@/components/ui/Button";
import { Ornamen } from "@/components/ui/Ornamen";
import { RevealOnView } from "@/components/ui/RevealOnView";
import { ScrollDrift } from "@/components/ui/ScrollDrift";
import { SectionRule } from "@/components/ui/SectionRule";
import { getDictionary } from "@/dictionaries";
import type { Hidangan, KategoriHidangan } from "@/data/gastronomi";
import { HIDANGAN_PHOTOS } from "@/lib/gastronomiPhotos";
import type { Locale } from "@/lib/i18n";
import { localizedPath, toLocale } from "@/lib/i18n";
import { kategoriHidanganLabel } from "@/lib/labels";
import { generatePageMetadata } from "@/lib/metadata";
import { gastronomiItemListSchema } from "@/lib/schema";
import { cn } from "@/lib/utils";
import { localizedHidanganList } from "@/translations/gastronomi.en";
import { localizedLokasiList } from "@/translations/lokasi.en";

interface GastronomiPageProps {
  params: Promise<{ locale: string }>;
}

interface KategoriStyle {
  icon: LucideIcon;
  pillClassName: string;
  placeholderGradient: string;
}

const KATEGORI_HIDANGAN_STYLE: Record<KategoriHidangan, KategoriStyle> = {
  "Hidangan Utama": {
    icon: Soup,
    pillClassName: "border-dark-900/15 bg-dark-50 text-dark-800",
    placeholderGradient: "from-dark-700 to-dark-900",
  },
  "Jajanan Tradisional": {
    icon: Cookie,
    pillClassName: "border-gold-600/30 bg-gold-50 text-gold-600",
    placeholderGradient: "from-gold-500 to-gold-600",
  },
};

export async function generateMetadata({ params }: GastronomiPageProps): Promise<Metadata> {
  const locale = toLocale((await params).locale);
  const dict = getDictionary(locale);

  return generatePageMetadata({
    title: dict.gastronomi.h1,
    description:
      locale === "en"
        ? "Discover traditional dishes and snacks from Pelaga and Belok/Sidan, from Ayam Betutu and Mujair Nyat-Nyat to market snacks like Lak-Lak and Lukis."
        : "Kenali hidangan dan jajanan tradisional khas Pelaga dan Belok/Sidan, dari Ayam Betutu dan Mujair Nyat-Nyat hingga jajanan pasar seperti Lak-Lak dan Lukis.",
    path: "/gastronomi",
    locale,
  });
}

// Kartu hidangan gaya "artikel majalah" — foto banner lebar dengan rasio
// tetap (independen dari panjang teks), lalu isi cerita mengalir di bawahnya
// dalam kolom ganda di layar besar. Ini menggantikan layout dua-kolom
// sejajar (foto vs teks) yang sebelumnya bikin banyak spasi kosong di
// bawah foto karena cerita tiap hidangan bisa 4-5 paragraf.
function HidanganCard({
  hidangan,
  index,
  priority = false,
  locale,
  desaLabel,
  ditemukanDi,
}: {
  hidangan: Hidangan;
  index: number;
  priority?: boolean;
  locale: Locale;
  desaLabel: Record<string, string>;
  ditemukanDi: string;
}) {
  const fotoList = HIDANGAN_PHOTOS[hidangan.slug] ?? [];
  const { icon: Icon, pillClassName, placeholderGradient } =
    KATEGORI_HIDANGAN_STYLE[hidangan.kategori];
  const ordinal = String(index + 1).padStart(2, "0");
  // `nama` warung tidak diterjemahkan (nama usaha tetap sama di kedua
  // bahasa), jadi pencarian by-name aman dilakukan langsung di list yang
  // sudah dilokalkan.
  const warungLokasi = hidangan.warung
    ? localizedLokasiList(locale).find(
        (lokasi) =>
          lokasi.jenis === "amenities" &&
          lokasi.desa === hidangan.warung!.desa &&
          lokasi.nama === hidangan.warung!.nama,
      )
    : undefined;

  return (
    <RevealOnView variant="fade-up" className={index > 0 ? "mt-24 lg:mt-32" : ""}>
      <article className="group relative lg:grid lg:grid-cols-[38%_1fr] lg:items-start lg:gap-12">
        <div className="relative max-w-sm lg:max-w-none">
          {/* Bingkai aksen di belakang foto, sedikit miring — kesan "polaroid"
              travelogue, foto jadi elemen kecil di samping cerita, bukan
              banner lebar seperti sebelumnya. */}
          <div className="pointer-events-none absolute -top-3 -left-3 z-0 hidden h-full w-full -rotate-2 rounded-[4px] border-2 border-gold-400/40 lg:block" />

          <div className="relative aspect-[4/5] overflow-hidden rounded-[4px] shadow-lg">
            <HidanganPhotoCarousel
              photos={fotoList}
              priority={priority}
              sizes="(min-width: 1024px) 38vw, (min-width: 640px) 60vw, 100vw"
              placeholder={
                <div
                  className={cn(
                    "flex h-full w-full items-center justify-center bg-gradient-to-br",
                    placeholderGradient,
                  )}
                >
                  <Icon
                    className="size-14 text-cream-50/70"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </div>
              }
            />
          </div>

          <div className="pointer-events-none absolute -right-3 -bottom-3 z-10 h-10 w-10 text-gold-500 sm:h-12 sm:w-12">
            <ScrollDrift rotate={25} className="h-full w-full">
              <Ornamen name="corner-accent" className="h-full w-full" />
            </ScrollDrift>
          </div>
        </div>

        <div className="relative mt-10 max-w-3xl lg:mt-0">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-8 -left-2 z-0 select-none sm:-top-12 lg:left-0"
          >
            <span className="block text-6xl leading-none font-bold text-dark-900/8 sm:text-7xl lg:text-colossal">
              {ordinal}
            </span>
          </div>

          <div className="relative z-10">
            <span className="inline-flex items-center gap-2">
              <span
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-caption font-semibold tracking-wide uppercase",
                  pillClassName,
                )}
              >
                <Icon className="size-3.5" strokeWidth={2.5} aria-hidden="true" />
                {kategoriHidanganLabel(hidangan.kategori, locale)}
              </span>
              <span className="h-4 w-4 -translate-x-1 text-gold-500 opacity-0 transition-all duration-500 ease-out group-hover:translate-x-0 group-hover:rotate-12 group-hover:opacity-100">
                <Ornamen name="crown" className="h-full w-full" />
              </span>
            </span>

            <h3 className="mt-4 font-display text-title text-dark-900">{hidangan.nama}</h3>
            <p className="mt-1 text-sm font-semibold tracking-wide text-gold-600 uppercase">
              {hidangan.tagline}
            </p>

            <div className="mt-6 max-w-2xl text-cream-500">
              {hidangan.cerita.map((paragraf, paragrafIndex) => (
                <p
                  key={paragrafIndex}
                  className={cn(
                    "mb-4 leading-relaxed last:mb-0",
                    paragrafIndex === 0
                      ? "border-l-2 border-gold-400/40 pl-4 text-base font-medium text-dark-700 sm:text-lg"
                      : "text-sm sm:text-[0.9375rem]",
                  )}
                >
                  {paragraf}
                </p>
              ))}
            </div>

            {hidangan.warung && (
              <div className="mt-2 flex items-center gap-2 border-t border-cream-200 pt-4 text-sm font-semibold text-dark-800">
                <MapPin className="size-4 text-gold-600" strokeWidth={2} aria-hidden="true" />
                {warungLokasi ? (
                  <>
                    {ditemukanDi}{" "}
                    <Link
                      href={localizedPath(`/peta?lokasi=${warungLokasi.slug}`, locale)}
                      className="underline decoration-gold-400 decoration-2 underline-offset-4"
                    >
                      {warungLokasi.nama}, {desaLabel[hidangan.warung.desa]}
                    </Link>
                  </>
                ) : (
                  <>
                    {ditemukanDi} {hidangan.warung.nama}, {desaLabel[hidangan.warung.desa]}
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </article>
    </RevealOnView>
  );
}

export default async function GastronomiPage({ params }: GastronomiPageProps) {
  const locale = toLocale((await params).locale);
  const dict = getDictionary(locale);
  const hidanganList = localizedHidanganList(locale);
  const hidanganUtama = hidanganList.filter((h) => h.kategori === "Hidangan Utama");
  const jajananTradisional = hidanganList.filter(
    (h) => h.kategori === "Jajanan Tradisional",
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(gastronomiItemListSchema(hidanganList, locale)),
        }}
      />

      {/* A) Opener — kanvas cream */}
      <section className="relative overflow-hidden bg-cream-50 px-5 py-16 md:px-8 lg:px-16 lg:py-24">
        <div className="pointer-events-none absolute -top-10 right-0 z-0 hidden h-56 w-56 translate-x-1/4 text-gold-500/10 lg:block xl:h-72 xl:w-72">
          <ScrollDrift rotate={70} y={60} className="h-full w-full">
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
          <SectionRule ornament="divider-horizontal-wide" label={dict.gastronomi.eyebrow} />
          <h1 className="mt-6 max-w-3xl font-display text-display text-dark-900">
            {dict.gastronomi.h1}
          </h1>
          <div className="relative mt-4 max-w-2xl pl-6">
            <div className="pointer-events-none absolute top-1 left-0 z-0 hidden h-full w-3 text-gold-400/25 lg:block">
              <ScrollDrift y={20} className="h-full w-full">
                <Ornamen name="divider-vertical" className="h-full w-full" />
              </ScrollDrift>
            </div>
            <p className="relative text-lg leading-relaxed text-cream-500">
              {dict.gastronomi.intro(hidanganList.length)}
            </p>
          </div>
        </div>
      </section>

      {/* B) Hidangan Utama */}
      <section className="relative overflow-hidden bg-cream-50 px-5 py-16 md:px-8 lg:px-16 lg:py-24">
        <div className="pointer-events-none absolute top-1/3 right-0 z-0 hidden h-80 w-80 translate-x-1/3 text-dark-900/5 lg:block xl:h-[26rem] xl:w-[26rem]">
          <ScrollDrift rotate={-30} y={90} scale={0.1} className="h-full w-full">
            <Ornamen name="barong-complex" className="h-full w-full" />
          </ScrollDrift>
        </div>
        <div className="pointer-events-none absolute top-10 left-0 z-0 hidden h-32 w-8 -translate-x-2 text-gold-400/20 lg:block">
          <ScrollDrift y={50} className="h-full w-full">
            <Ornamen name="lines-vertical" className="h-full w-full" />
          </ScrollDrift>
        </div>

        <div className="relative mx-auto max-w-6xl">
          <SectionRule ornament="divider-horizontal-2" label={dict.gastronomi.hidanganUtamaLabel} />
          <h2 className="mt-6 font-display text-display text-dark-900">
            {dict.gastronomi.hidanganUtamaHeading}
          </h2>

          <div className="mt-16">
            {hidanganUtama.map((hidangan, index) => (
              <HidanganCard
                key={hidangan.id}
                hidangan={hidangan}
                index={index}
                priority={index === 0}
                locale={locale}
                desaLabel={dict.common.desaLabel}
                ditemukanDi={dict.gastronomi.ditemukanDi}
              />
            ))}
          </div>
        </div>
      </section>

      {/* C) Jajanan Tradisional */}
      <section className="relative overflow-hidden bg-cream-100 px-5 py-16 md:px-8 lg:px-16 lg:py-24">
        <div className="pointer-events-none absolute top-4 left-1/2 z-0 hidden h-16 w-6 -translate-x-1/2 text-gold-400/30 lg:block">
          <ScrollDrift y={20} rotate={10} className="h-full w-full">
            <Ornamen name="floral-vertical" className="h-full w-full" />
          </ScrollDrift>
        </div>
        <div className="pointer-events-none absolute bottom-0 left-1/2 z-0 hidden h-80 w-80 -translate-x-1/2 translate-y-1/4 text-dark-900/4 lg:block xl:h-96 xl:w-96">
          <ScrollDrift rotate={-15} scale={0.1} className="h-full w-full">
            <Ornamen name="barong-face" className="h-full w-full" />
          </ScrollDrift>
        </div>
        <div className="pointer-events-none absolute top-1/2 left-0 z-0 hidden h-72 w-72 -translate-x-1/3 -translate-y-1/2 text-gold-500/15 lg:block xl:h-96 xl:w-96">
          <ScrollDrift rotate={90} y={80} className="h-full w-full">
            <Ornamen name="mandala-lotus" className="h-full w-full" />
          </ScrollDrift>
        </div>
        <div className="pointer-events-none absolute top-1/2 right-0 z-0 hidden h-72 w-72 translate-x-1/3 -translate-y-1/2 text-gold-500/15 lg:block xl:h-96 xl:w-96">
          <ScrollDrift rotate={-90} y={80} className="h-full w-full">
            <Ornamen name="mandala-lotus" className="h-full w-full" />
          </ScrollDrift>
        </div>
        <div className="pointer-events-none absolute right-6 bottom-6 z-0 h-16 w-16 text-dark-900/10 lg:h-20 lg:w-20">
          <RevealOnView variant="scale-in" className="h-full w-full">
            <ScrollDrift rotate={40} className="h-full w-full">
              <Ornamen name="mahkota" className="h-full w-full" />
            </ScrollDrift>
          </RevealOnView>
        </div>

        <div className="relative mx-auto max-w-6xl">
          <SectionRule ornament="divider-horizontal" label={dict.gastronomi.jajananLabel} />
          <h2 className="mt-6 font-display text-display text-dark-900">
            {dict.gastronomi.jajananHeading}
          </h2>

          <div className="mt-16">
            {jajananTradisional.map((hidangan, index) => (
              <HidanganCard
                key={hidangan.id}
                hidangan={hidangan}
                index={index}
                locale={locale}
                desaLabel={dict.common.desaLabel}
                ditemukanDi={dict.gastronomi.ditemukanDi}
              />
            ))}
          </div>
        </div>
      </section>

      {/* D) CTA — kanvas cream */}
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
            {dict.gastronomi.ctaHeading}
          </h2>
          <p className="mt-4 text-lg text-cream-500">{dict.gastronomi.ctaParagraph}</p>
          <div className="group mt-8 flex items-center justify-center gap-4">
            <span className="hidden h-6 w-6 text-gold-500/60 transition-all duration-500 ease-out group-hover:-translate-x-1 group-hover:text-gold-500 sm:inline-block">
              <Ornamen name="corner-accent" className="h-full w-full -scale-x-100" />
            </span>
            <Button href={localizedPath("/peta", locale)} variant="primary" size="lg">
              {dict.common.ctaBukaPetaKawasan}
            </Button>
            <span className="hidden h-6 w-6 rotate-180 text-gold-500/60 transition-all duration-500 ease-out group-hover:translate-x-1 group-hover:text-gold-500 sm:inline-block">
              <Ornamen name="corner-accent" className="h-full w-full" />
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
