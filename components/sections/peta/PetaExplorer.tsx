"use client";

import { Navigation } from "lucide-react";
import dynamic from "next/dynamic";
import Link from "next/link";
import type { ReactNode } from "react";
import { useEffect, useMemo, useRef, useState } from "react";
import { Badge, KATEGORI_STYLES } from "@/components/ui/Badge";
import { ScrollDrift } from "@/components/ui/ScrollDrift";
import type { KategoriDestinasi } from "@/data/destinasi";
import { getDictionary } from "@/dictionaries";
import type { JenisFasilitas, JenisLokasi, Lokasi } from "@/data/lokasi";
import type { Locale } from "@/lib/i18n";
import { localizedPath } from "@/lib/i18n";
import { jenisFasilitasLabel } from "@/lib/labels";
import { googleMapsDirectionsUrl } from "@/lib/maps";
import { cn } from "@/lib/utils";
import { FACILITY_ICON, JENIS_ICON, jenisMetaLabel, lokasiIcon, lokasiLabel } from "./lokasiVisual";

// dynamic() must stay at module scope (react-hooks/static-components) —
// the loading fallback is a plain skeleton with no text so it doesn't need
// a locale-aware dictionary closed over it.
const MapCanvas = dynamic(() => import("./MapCanvas"), {
  ssr: false,
  loading: () => (
    <div
      aria-hidden="true"
      className="h-[60vh] w-full animate-pulse rounded-[4px] border border-cream-200 bg-cream-100 lg:h-[75vh]"
    />
  ),
});

const JENIS_TABS: Array<JenisLokasi | "semua"> = [
  "semua",
  "attraction",
  "amenities",
  "accommodation",
  "facility",
];

const KATEGORI_LIST = Object.keys(KATEGORI_STYLES) as KategoriDestinasi[];
const JENIS_FASILITAS_LIST = Object.keys(FACILITY_ICON) as JenisFasilitas[];

export interface PetaExplorerProps {
  lokasiList: Lokasi[];
  locale: Locale;
  /** Lokasi yang otomatis terpilih & tersorot saat halaman dibuka, mis. dari
   * link "Ditemukan di ..." di halaman gastronomi (/peta?lokasi=slug). */
  initialSelectedId?: string;
  /** Ornamen di-render di Server Component induk (Ornamen membaca file SVG
   * lewat fs, tidak bisa diimpor langsung ke komponen client ini) */
  mahkotaOrnament?: ReactNode;
  dividerOrnament?: ReactNode;
}

// dict di-resolve di sini (bukan diterima lewat prop) karena namespace
// petaExplorer punya function interpolasi (menampilkan) yang tidak bisa
// dikirim dari Server ke Client Component sebagai prop.
export function PetaExplorer({
  lokasiList,
  locale,
  initialSelectedId,
  mahkotaOrnament,
  dividerOrnament,
}: PetaExplorerProps) {
  const dict = getDictionary(locale).petaExplorer;
  const commonDict = getDictionary(locale).common;

  const [activeJenis, setActiveJenis] = useState<JenisLokasi | "semua">("semua");
  const [activeKategori, setActiveKategori] = useState<KategoriDestinasi | null>(null);
  const [activeJenisFasilitas, setActiveJenisFasilitas] = useState<JenisFasilitas | null>(
    null,
  );
  const [selectedId, setSelectedId] = useState<string | null>(initialSelectedId ?? null);
  const selectedItemRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!initialSelectedId) return;
    selectedItemRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filteredList = useMemo(() => {
    return lokasiList.filter((lokasi) => {
      if (activeJenis !== "semua" && lokasi.jenis !== activeJenis) return false;
      if (activeKategori && lokasi.jenis === "attraction" && lokasi.kategori !== activeKategori) {
        return false;
      }
      if (
        activeJenisFasilitas &&
        lokasi.jenis === "facility" &&
        lokasi.jenisFasilitas !== activeJenisFasilitas
      ) {
        return false;
      }
      return true;
    });
  }, [lokasiList, activeJenis, activeKategori, activeJenisFasilitas]);

  function handleJenisChange(jenis: JenisLokasi | "semua") {
    setActiveJenis(jenis);
    if (jenis !== "attraction") setActiveKategori(null);
    if (jenis !== "facility") setActiveJenisFasilitas(null);
  }

  return (
    <div>
      {/* Filter jenis lokasi */}
      <div className="flex flex-wrap items-center gap-2">
        {JENIS_TABS.map((jenis) => {
          const isActive = activeJenis === jenis;
          const Icon = jenis === "semua" ? null : JENIS_ICON[jenis];
          return (
            <button
              key={jenis}
              type="button"
              onClick={() => handleJenisChange(jenis)}
              className={cn(
                "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold tracking-wide transition-colors",
                isActive
                  ? "border-gold-600 bg-gold-400 text-dark-900"
                  : "border-cream-200 bg-cream-50 text-dark-700 hover:bg-cream-100",
              )}
            >
              {Icon && <Icon size={15} strokeWidth={2.5} aria-hidden="true" />}
              {jenis === "semua" ? dict.semuaLokasi : jenisMetaLabel(jenis, locale)}
            </button>
          );
        })}
        {mahkotaOrnament && (
          <span
            aria-hidden="true"
            className={cn(
              "h-5 w-5 text-gold-500 transition-all duration-500 ease-out",
              activeJenis === "semua"
                ? "scale-0 rotate-0 opacity-0"
                : "scale-100 rotate-12 opacity-100",
            )}
          >
            {mahkotaOrnament}
          </span>
        )}
      </div>

      {/* Filter kategori — hanya relevan untuk Tempat Wisata */}
      {activeJenis === "attraction" && (
        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveKategori(null)}
            className={cn(
              "rounded-full border px-3 py-1 text-caption font-semibold tracking-wide uppercase transition-colors",
              activeKategori === null
                ? "border-gold-600 bg-gold-50 text-gold-600"
                : "border-cream-200 text-cream-500 hover:bg-cream-100",
            )}
          >
            {dict.semuaKategori}
          </button>
          {KATEGORI_LIST.map((kategori) => (
            <button
              key={kategori}
              type="button"
              onClick={() => setActiveKategori(kategori)}
            >
              <Badge
                kategori={kategori}
                locale={locale}
                className={cn(
                  activeKategori === kategori &&
                    "ring-2 ring-gold-500 ring-offset-1 ring-offset-cream-50",
                )}
              />
            </button>
          ))}
        </div>
      )}

      {/* Filter jenis fasilitas — hanya relevan untuk Fasilitas Penunjang */}
      {activeJenis === "facility" && (
        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveJenisFasilitas(null)}
            className={cn(
              "rounded-full border px-3 py-1 text-caption font-semibold tracking-wide uppercase transition-colors",
              activeJenisFasilitas === null
                ? "border-gold-600 bg-gold-50 text-gold-600"
                : "border-cream-200 text-cream-500 hover:bg-cream-100",
            )}
          >
            {dict.semuaFasilitas}
          </button>
          {JENIS_FASILITAS_LIST.map((jenisFasilitas) => {
            const Icon = FACILITY_ICON[jenisFasilitas];
            const isActive = activeJenisFasilitas === jenisFasilitas;
            return (
              <button
                key={jenisFasilitas}
                type="button"
                onClick={() => setActiveJenisFasilitas(jenisFasilitas)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-caption font-semibold tracking-wide uppercase transition-colors",
                  isActive
                    ? "border-gold-600 bg-gold-50 text-gold-600"
                    : "border-cream-200 bg-cream-50 text-dark-700 hover:bg-cream-100",
                )}
              >
                <Icon size={13} strokeWidth={2.5} aria-hidden="true" />
                {jenisFasilitasLabel(jenisFasilitas, locale)}
              </button>
            );
          })}
        </div>
      )}

      <p className="mt-4 text-caption tracking-wide text-cream-500 uppercase">
        {dict.menampilkan(filteredList.length, lokasiList.length)}
      </p>

      <div className="relative mt-4 grid grid-cols-1 gap-8 lg:grid-cols-[3fr_2fr] lg:items-start">
        {dividerOrnament && (
          <div className="pointer-events-none absolute inset-y-0 left-[60%] z-10 hidden w-4 -translate-x-1/2 text-gold-400/25 lg:block">
            <ScrollDrift y={25} className="h-full w-full">
              {dividerOrnament}
            </ScrollDrift>
          </div>
        )}
        <div className="lg:sticky lg:top-24">
          <MapCanvas
            lokasiList={filteredList}
            locale={locale}
            commonDict={commonDict}
            selectedId={selectedId}
            onSelect={setSelectedId}
          />
        </div>

        <div className="flex max-h-[60vh] flex-col gap-3 overflow-y-auto pr-1 lg:max-h-[75vh]">
          {filteredList.length === 0 && (
            <p className="text-sm text-cream-500">{dict.tidakAdaLokasi}</p>
          )}
          {filteredList.map((lokasi) => {
            const Icon = lokasiIcon(lokasi);
            const isSelected = lokasi.id === selectedId;
            return (
              <div
                key={lokasi.id}
                ref={isSelected ? selectedItemRef : undefined}
                className={cn(
                  "rounded-[4px] border transition-colors",
                  isSelected
                    ? "border-gold-500 bg-gold-50"
                    : "border-cream-200 bg-cream-50 hover:border-cream-500/40",
                )}
              >
                <button
                  type="button"
                  onClick={() => setSelectedId(isSelected ? null : lokasi.id)}
                  className="flex w-full items-start gap-3 px-4 py-3 text-left"
                >
                  <span
                    className={cn(
                      "flex h-9 w-9 shrink-0 items-center justify-center rounded-full",
                      isSelected ? "bg-gold-400 text-dark-900" : "bg-dark-900 text-cream-50",
                    )}
                  >
                    <Icon size={16} strokeWidth={2.5} aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-caption font-semibold tracking-wide text-cream-500 uppercase">
                      {jenisMetaLabel(lokasi.jenis, locale)} · {lokasiLabel(lokasi, locale)}
                    </span>
                    <span className="mt-0.5 block font-display text-lg leading-snug text-dark-900">
                      {lokasi.nama}
                    </span>
                    <span className="mt-0.5 block text-sm text-cream-500">
                      {lokasi.jamBuka}
                    </span>
                  </span>
                </button>

                {isSelected && (
                  <div className="flex flex-wrap gap-4 border-t border-gold-500/30 px-4 py-3">
                    <a
                      href={googleMapsDirectionsUrl(lokasi.koordinat)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-dark-900 underline decoration-gold-400 decoration-2 underline-offset-4"
                    >
                      <Navigation size={14} strokeWidth={2.5} aria-hidden="true" />
                      {commonDict.ruteKeLokasi}
                    </a>
                    {lokasi.jenis === "attraction" && (
                      <Link
                        href={localizedPath(`/destinasi/${lokasi.desa}/${lokasi.slug}`, locale)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-dark-700"
                      >
                        {commonDict.lihatDetail}
                      </Link>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
