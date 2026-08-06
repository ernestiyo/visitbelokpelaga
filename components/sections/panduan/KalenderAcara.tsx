"use client";

import { CalendarDays, ChevronLeft, ChevronRight, Sparkles, X } from "lucide-react";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { RevealOnView } from "@/components/ui/RevealOnView";
import { ScrollDrift } from "@/components/ui/ScrollDrift";
import { TAHUN_KALENDER, type AcaraKalender } from "@/data/kalender";
import { getDictionary } from "@/dictionaries";
import { formatDateLong, monthLabelsLong, weekdayLabelsMondayFirst } from "@/lib/format";
import type { Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export interface KalenderAcaraProps {
  acaraList: AcaraKalender[];
  locale: Locale;
  /** Ornamen di-render di Server Component induk (Ornamen membaca file SVG
   * lewat fs, tidak bisa diimpor langsung ke komponen client ini) */
  terdekatOrnament?: ReactNode;
}

// dict di-resolve di sini (bukan diterima lewat prop) karena namespace
// kalenderAcara punya function interpolasi (ariaDialogAcara) yang tidak
// bisa dikirim dari Server ke Client Component sebagai prop.
export function KalenderAcara({ acaraList, locale, terdekatOrnament }: KalenderAcaraProps) {
  const dict = getDictionary(locale).kalenderAcara;
  const bulanLabel = useMemo(() => monthLabelsLong(locale), [locale]);
  const hariLabel = useMemo(() => weekdayLabelsMondayFirst(locale), [locale]);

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
      today.getFullYear() === TAHUN_KALENDER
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

  const daysInMonth = new Date(TAHUN_KALENDER, activeMonth + 1, 0).getDate();
  const firstWeekday = (new Date(TAHUN_KALENDER, activeMonth, 1).getDay() + 6) % 7;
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
              {dict.acaraTerdekat}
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
                        {formatDateLong(acara.tanggal, locale)}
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
            aria-label={dict.ariaBulanSebelumnya}
            className="inline-flex size-9 items-center justify-center rounded-full border border-cream-200 text-dark-800 transition-colors hover:bg-cream-100"
          >
            <ChevronLeft size={16} strokeWidth={2.5} aria-hidden="true" />
          </button>
          <p className="font-display text-title text-dark-900">
            {bulanLabel[activeMonth]} <span className="text-cream-500">{TAHUN_KALENDER}</span>
          </p>
          <button
            type="button"
            onClick={() => setActiveMonth((m) => (m + 1) % 12)}
            aria-label={dict.ariaBulanBerikutnya}
            className="inline-flex size-9 items-center justify-center rounded-full border border-cream-200 text-dark-800 transition-colors hover:bg-cream-100"
          >
            <ChevronRight size={16} strokeWidth={2.5} aria-hidden="true" />
          </button>
        </div>

        {/* Pilih bulan cepat */}
        <div className="mt-5 flex flex-wrap gap-1.5">
          {bulanLabel.map((label, index) => {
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
          {hariLabel.map((hari) => (
            <span
              key={hari}
              className="text-xs font-semibold tracking-wide text-cream-500 uppercase"
            >
              {hari}
            </span>
          ))}

          {cells.map((day, index) => {
            if (day === null) return <span key={`blank-${index}`} aria-hidden="true" />;

            const tanggal = `${TAHUN_KALENDER}-${String(activeMonth + 1).padStart(2, "0")}-${String(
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
                  "mx-auto flex aspect-square w-full max-w-10 items-center justify-center rounded-full text-sm font-semibold transition-all",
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
          {dict.legenda}
        </p>
      </div>

      {/* Popup detail acara */}
      {selectedTanggal && selectedAcara.length > 0 && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={dict.ariaDialogAcara(formatDateLong(selectedTanggal, locale))}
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
                aria-label={dict.ariaTutup}
                className="absolute top-5 right-5 inline-flex size-8 items-center justify-center rounded-full text-dark-800 transition-colors hover:bg-cream-100"
              >
                <X size={18} strokeWidth={2} aria-hidden="true" />
              </button>

              <span className="inline-flex size-11 items-center justify-center rounded-full bg-dark-900 text-gold-400">
                <Sparkles size={18} strokeWidth={2} aria-hidden="true" />
              </span>
              <p className="mt-4 text-caption font-semibold tracking-[0.2em] text-gold-600 uppercase">
                {formatDateLong(selectedTanggal, locale)}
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
