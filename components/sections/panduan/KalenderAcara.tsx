"use client";

import { CalendarDays, ChevronLeft, ChevronRight, Sparkles, X } from "lucide-react";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { RevealOnView } from "@/components/ui/RevealOnView";
import { ScrollDrift } from "@/components/ui/ScrollDrift";
import { BULAN_LABEL, type AcaraKalender } from "@/data/kalender";
import { cn } from "@/lib/utils";

const HARI_LABEL = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"];
const TAHUN = 2026;

export interface KalenderAcaraProps {
  acaraList: AcaraKalender[];
  /** Ornamen di-render di Server Component induk (Ornamen membaca file SVG
   * lewat fs, tidak bisa diimpor langsung ke komponen client ini) */
  terdekatOrnament?: ReactNode;
}

function formatTanggalPanjang(tanggal: string): string {
  const [, m, d] = tanggal.split("-").map(Number);
  return `${d} ${BULAN_LABEL[m - 1]} ${TAHUN}`;
}

export function KalenderAcara({ acaraList, terdekatOrnament }: KalenderAcaraProps) {
  const acaraByTanggal = useMemo(() => {
    const map = new Map<string, AcaraKalender[]>();
    for (const acara of acaraList) {
      const existing = map.get(acara.tanggal);
      if (existing) existing.push(acara);
      else map.set(acara.tanggal, [acara]);
    }
    return map;
  }, [acaraList]);

  const bulanDenganAcara = useMemo(() => {
    const set = new Set<number>();
    for (const acara of acaraList) {
      set.add(Number(acara.tanggal.slice(5, 7)) - 1);
    }
    return set;
  }, [acaraList]);

  const acaraTerdekat = useMemo(() => {
    const today = new Date();
    const todayKey =
      today.getFullYear() === TAHUN
        ? `${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`
        : "01-01";
    return acaraList
      .filter((acara) => acara.tanggal.slice(5) >= todayKey)
      .slice(0, 4);
  }, [acaraList]);

  const defaultMonth = useMemo(() => {
    if (acaraTerdekat[0]) return Number(acaraTerdekat[0].tanggal.slice(5, 7)) - 1;
    return 0;
  }, [acaraTerdekat]);

  const [activeMonth, setActiveMonth] = useState(defaultMonth);
  const [selectedTanggal, setSelectedTanggal] = useState<string | null>(null);

  const daysInMonth = new Date(TAHUN, activeMonth + 1, 0).getDate();
  const firstWeekday = (new Date(TAHUN, activeMonth, 1).getDay() + 6) % 7;
  const cells: Array<number | null> = [
    ...Array.from({ length: firstWeekday }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  const selectedAcara = selectedTanggal ? (acaraByTanggal.get(selectedTanggal) ?? []) : [];

  useEffect(() => {
    if (!selectedTanggal) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setSelectedTanggal(null);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedTanggal]);

  function openTanggal(tanggal: string) {
    const bulan = Number(tanggal.slice(5, 7)) - 1;
    setActiveMonth(bulan);
    setSelectedTanggal(tanggal);
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:items-start lg:gap-14">
      {/* Panel info + acara terdekat */}
      <div>

        {acaraTerdekat.length > 0 && (
          <div className="relative mt-8 pl-6">
            {terdekatOrnament && (
              <div className="pointer-events-none absolute top-0 left-0 z-0 h-full w-3 text-gold-400/30">
                <ScrollDrift y={16} className="h-full w-full">
                  {terdekatOrnament}
                </ScrollDrift>
              </div>
            )}
            <p className="relative text-caption font-semibold tracking-[0.2em] text-gold-600 uppercase">
              Acara Terdekat
            </p>
            <ul className="relative mt-4 space-y-1">
              {acaraTerdekat.map((acara) => (
                <li key={acara.id}>
                  <button
                    type="button"
                    onClick={() => openTanggal(acara.tanggal)}
                    className="group flex w-full items-start gap-3 rounded-[4px] px-2 py-2.5 text-left transition-colors hover:bg-cream-100"
                  >
                    <span className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-dark-900 text-gold-400">
                      <CalendarDays size={14} strokeWidth={2} aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs font-semibold tracking-wide text-gold-600 uppercase">
                        {formatTanggalPanjang(acara.tanggal)}
                      </span>
                      <span className="block font-display text-base leading-snug text-dark-900 group-hover:underline group-hover:decoration-gold-400 group-hover:decoration-2 group-hover:underline-offset-4">
                        {acara.nama}
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Kalender */}
      <div className="rounded-[4px] border border-cream-200 bg-cream-50 p-5 shadow-sm sm:p-7">
        <div className="flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => setActiveMonth((m) => (m + 11) % 12)}
            aria-label="Bulan sebelumnya"
            className="inline-flex size-9 items-center justify-center rounded-full border border-cream-200 text-dark-800 transition-colors hover:bg-cream-100"
          >
            <ChevronLeft size={16} strokeWidth={2.5} aria-hidden="true" />
          </button>
          <p className="font-display text-title text-dark-900">
            {BULAN_LABEL[activeMonth]} <span className="text-cream-500">{TAHUN}</span>
          </p>
          <button
            type="button"
            onClick={() => setActiveMonth((m) => (m + 1) % 12)}
            aria-label="Bulan berikutnya"
            className="inline-flex size-9 items-center justify-center rounded-full border border-cream-200 text-dark-800 transition-colors hover:bg-cream-100"
          >
            <ChevronRight size={16} strokeWidth={2.5} aria-hidden="true" />
          </button>
        </div>

        {/* Pilih bulan cepat */}
        <div className="mt-5 flex flex-wrap gap-1.5">
          {BULAN_LABEL.map((label, index) => {
            const isActive = index === activeMonth;
            const hasAcara = bulanDenganAcara.has(index);
            return (
              <button
                key={label}
                type="button"
                onClick={() => setActiveMonth(index)}
                className={cn(
                  "relative rounded-full px-2.5 py-1 text-xs font-semibold tracking-wide uppercase transition-colors",
                  isActive
                    ? "bg-dark-900 text-gold-400"
                    : "text-cream-500 hover:bg-cream-100 hover:text-dark-800",
                )}
              >
                {label.slice(0, 3)}
                {hasAcara && (
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute -top-0.5 -right-0.5 size-1.5 rounded-full",
                      isActive ? "bg-gold-400" : "bg-gold-500",
                    )}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Grid hari */}
        <div className="mt-6 grid grid-cols-7 gap-y-2 text-center">
          {HARI_LABEL.map((hari) => (
            <span
              key={hari}
              className="text-xs font-semibold tracking-wide text-cream-500 uppercase"
            >
              {hari}
            </span>
          ))}

          {cells.map((day, index) => {
            if (day === null) return <span key={`blank-${index}`} aria-hidden="true" />;

            const tanggal = `${TAHUN}-${String(activeMonth + 1).padStart(2, "0")}-${String(
              day,
            ).padStart(2, "0")}`;
            const acaraHariIni = acaraByTanggal.get(tanggal);
            const isSelected = tanggal === selectedTanggal;

            if (!acaraHariIni) {
              return (
                <span
                  key={tanggal}
                  className="flex h-10 items-center justify-center text-sm text-dark-700/70"
                >
                  {day}
                </span>
              );
            }

            return (
              <button
                key={tanggal}
                type="button"
                onClick={() => setSelectedTanggal(tanggal)}
                aria-haspopup="dialog"
                className={cn(
                  "mx-auto flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold transition-all",
                  isSelected
                    ? "bg-dark-900 text-gold-400 ring-2 ring-gold-500 ring-offset-2 ring-offset-cream-50"
                    : "bg-gold-400 text-dark-900 hover:bg-gold-500 hover:-translate-y-0.5",
                )}
              >
                {day}
              </button>
            );
          })}
        </div>

        <p className="mt-6 flex items-center gap-2 text-xs text-cream-500">
          <span aria-hidden="true" className="inline-flex size-3 shrink-0 rounded-full bg-gold-400" />
          Tanggal bertanda emas menandakan hari suci atau perayaan — klik untuk detail
        </p>
      </div>

      {/* Popup detail acara */}
      {selectedTanggal && selectedAcara.length > 0 && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Acara pada ${formatTanggalPanjang(selectedTanggal)}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-dark-900/60 p-4 backdrop-blur-sm"
          onClick={() => setSelectedTanggal(null)}
        >
          <RevealOnView
            variant="scale-in"
            durationMs={250}
            className="w-full max-w-md"
          >
            <div
              onClick={(event) => event.stopPropagation()}
              className="relative max-h-[80vh] overflow-y-auto rounded-[4px] border border-cream-200 bg-cream-50 p-7 shadow-xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelectedTanggal(null)}
                aria-label="Tutup"
                className="absolute top-5 right-5 inline-flex size-8 items-center justify-center rounded-full text-dark-800 transition-colors hover:bg-cream-100"
              >
                <X size={18} strokeWidth={2} aria-hidden="true" />
              </button>

              <span className="inline-flex size-11 items-center justify-center rounded-full bg-dark-900 text-gold-400">
                <Sparkles size={18} strokeWidth={2} aria-hidden="true" />
              </span>
              <p className="mt-4 text-caption font-semibold tracking-[0.2em] text-gold-600 uppercase">
                {formatTanggalPanjang(selectedTanggal)}
              </p>

              <div className="mt-2 divide-y divide-cream-200">
                {selectedAcara.map((acara) => (
                  <div key={acara.id} className="py-4 first:pt-0 last:pb-0">
                    <h3 className="font-display text-title text-dark-900">{acara.nama}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-cream-500">
                      {acara.deskripsi}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </RevealOnView>
        </div>
      )}
    </div>
  );
}
