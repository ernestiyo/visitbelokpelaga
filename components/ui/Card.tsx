import { Mountain } from "lucide-react";
import type { Desa } from "@/data/desa";
import type { Destinasi } from "@/data/destinasi";
import { formatCurrencyIDR } from "@/lib/format";
import type { Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { Badge, KATEGORI_STYLES } from "./Badge";
import { ImageWithLoader } from "./ImageWithLoader";

interface CardImage {
  src: string;
  alt: string;
}

interface CardDestinasiProps {
  variant: "destinasi";
  destinasi: Destinasi;
  locale: Locale;
  /** Belum ada foto → tampilkan placeholder bertema kategori */
  gambar?: CardImage;
  className?: string;
}

interface CardDesaProps {
  variant: "desa";
  desa: Desa;
  locale: Locale;
  /** Belum ada foto → tampilkan placeholder bertema desa */
  gambar?: CardImage;
  className?: string;
}

export type CardProps = CardDestinasiProps | CardDesaProps;

const KATEGORI_PLACEHOLDER_GRADIENT: Record<Destinasi["kategori"], string> = {
  Alam: "from-dark-700 to-dark-900",
  Budaya: "from-red-500 to-red-700",
  Agro: "from-gold-500 to-gold-600",
  Petualangan: "from-cream-500 to-dark-800",
  Religi: "from-dark-800 to-dark-900",
  Panorama: "from-cream-500 to-gold-600",
};

const CARD_LABELS: Record<Locale, {
  tiketMasuk: string;
  desaWisata: string;
  ketinggian: string;
  dariDenpasar: string;
  dariUbud: string;
  komoditas: string;
}> = {
  id: {
    tiketMasuk: "Tiket Masuk",
    desaWisata: "Desa Wisata",
    ketinggian: "Ketinggian",
    dariDenpasar: "Dari Denpasar",
    dariUbud: "Dari Ubud",
    komoditas: "Komoditas",
  },
  en: {
    tiketMasuk: "Entry Fee",
    desaWisata: "Tourism Village",
    ketinggian: "Elevation",
    dariDenpasar: "From Denpasar",
    dariUbud: "From Ubud",
    komoditas: "Produce",
  },
};

function KategoriIcon({
  kategori,
  className,
}: {
  kategori: Destinasi["kategori"];
  className?: string;
}) {
  const Icon = KATEGORI_STYLES[kategori].icon;
  return <Icon className={className} strokeWidth={1.5} aria-hidden="true" />;
}

export function Card(props: CardProps) {
  if (props.variant === "desa") {
    return (
      <CardDesa
        desa={props.desa}
        locale={props.locale}
        gambar={props.gambar}
        className={props.className}
      />
    );
  }
  return (
    <CardDestinasi
      destinasi={props.destinasi}
      locale={props.locale}
      gambar={props.gambar}
      className={props.className}
    />
  );
}

function CardDestinasi({
  destinasi,
  locale,
  gambar,
  className,
}: Omit<CardDestinasiProps, "variant">) {
  const labels = CARD_LABELS[locale];
  return (
    <article
      className={cn(
        "group relative flex h-full flex-col rounded-3xl border border-cream-200 bg-cream-50 shadow-sm transition-shadow duration-300 hover:shadow-xl",
        className,
      )}
    >
      {/* Badge sengaja overlap ke bawah tepi foto (bagian dari clipping
          rounded-t-3xl di div dalam), jadi wrapper luar ini TIDAK boleh
          overflow-hidden supaya badge tidak ikut terpotong. */}
      <div className="relative aspect-[4/3]">
        <div className="absolute inset-0 overflow-hidden rounded-t-3xl">
          {gambar ? (
            <ImageWithLoader
              src={gambar.src}
              alt={gambar.alt}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div
              className={cn(
                "flex h-full w-full items-center justify-center bg-gradient-to-br",
                KATEGORI_PLACEHOLDER_GRADIENT[destinasi.kategori],
              )}
            >
              <KategoriIcon
                kategori={destinasi.kategori}
                className="size-12 text-cream-50/70"
              />
            </div>
          )}
          <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/50 to-transparent" />
        </div>
        <div className="absolute -bottom-4 left-4 z-10">
          <Badge
            kategori={destinasi.kategori}
            locale={locale}
            className="bg-cream-50/95 shadow-md backdrop-blur-sm"
          />
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3 rounded-b-3xl px-5 pt-8 pb-5">
        <h3 className="font-display text-title leading-snug text-dark-900">
          {destinasi.nama}
        </h3>
        <p className="line-clamp-2 text-sm leading-relaxed text-cream-500">
          {destinasi.deskripsi}
        </p>
        <div className="mt-auto flex items-center justify-between border-t border-cream-200 pt-3">
          <span className="text-caption tracking-wide text-cream-500 uppercase">
            {labels.tiketMasuk}
          </span>
          <span className="text-sm font-semibold text-gold-600">
            {formatCurrencyIDR(destinasi.hargaTiket, locale)}
          </span>
        </div>
      </div>
    </article>
  );
}

function CardDesa({ desa, locale, gambar, className }: Omit<CardDesaProps, "variant">) {
  const labels = CARD_LABELS[locale];
  const ketinggianLabel =
    desa.ketinggian.minMdpl === desa.ketinggian.maxMdpl
      ? `${desa.ketinggian.minMdpl} ${locale === "en" ? "masl" : "mdpl"}`
      : `${desa.ketinggian.minMdpl}-${desa.ketinggian.maxMdpl} ${locale === "en" ? "masl" : "mdpl"}`;

  return (
    <article
      className={cn(
        "group relative overflow-hidden rounded-[2rem] border border-cream-200 bg-cream-50 shadow-sm transition-shadow duration-300 hover:shadow-2xl lg:grid lg:grid-cols-2",
        className,
      )}
    >
      <div className="relative aspect-[16/10] overflow-hidden lg:aspect-auto">
        {gambar ? (
          <ImageWithLoader
            src={gambar.src}
            alt={gambar.alt}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-dark-800 to-dark-900">
            <Mountain
              className="size-16 text-cream-50/70"
              aria-hidden="true"
            />
          </div>
        )}
      </div>

      <div className="flex flex-col gap-5 p-8 lg:p-10">
        <span className="text-caption font-semibold tracking-[0.2em] text-gold-600 uppercase">
          {labels.desaWisata}
        </span>
        <h3 className="font-display text-display leading-[1.05] text-dark-900">
          {desa.nama}
        </h3>
        <p className="text-base leading-relaxed text-cream-500">
          {desa.deskripsi}
        </p>

        <dl className="mt-2 grid grid-cols-2 gap-4 border-t border-cream-200 pt-5">
          <div>
            <dt className="text-caption tracking-wide text-cream-500 uppercase">
              {labels.ketinggian}
            </dt>
            <dd className="font-display text-lg text-dark-800">
              {ketinggianLabel}
            </dd>
          </div>
          <div>
            <dt className="text-caption tracking-wide text-cream-500 uppercase">
              {labels.dariDenpasar}
            </dt>
            <dd className="font-display text-lg text-dark-800">
              {desa.jarakDariDenpasarKm} km
            </dd>
          </div>
          <div>
            <dt className="text-caption tracking-wide text-cream-500 uppercase">
              {labels.dariUbud}
            </dt>
            <dd className="font-display text-lg text-dark-800">
              {desa.jarakDariUbudKm} km
            </dd>
          </div>
          <div>
            <dt className="text-caption tracking-wide text-cream-500 uppercase">
              {labels.komoditas}
            </dt>
            <dd className="text-sm text-dark-700">
              {desa.komoditasUnggulan.join(", ")}
            </dd>
          </div>
        </dl>
      </div>
    </article>
  );
}
