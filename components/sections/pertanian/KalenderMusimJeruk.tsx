import type { BulanMusimJeruk, StatusMusimJeruk } from "@/data/pertanian";
import { monthLabelsLong } from "@/lib/format";
import type { Locale } from "@/lib/i18n";
import { statusMusimJerukLabel } from "@/lib/labels";
import { cn } from "@/lib/utils";

export interface KalenderMusimJerukProps {
  bulanList: BulanMusimJeruk[];
  statusDeskripsi: Record<StatusMusimJeruk, string>;
  locale: Locale;
}

// Warna status sengaja menggunakan bahasa yang sama dengan KATEGORI_STYLES di
// Badge.tsx (Budaya -> red, Agro -> gold, Alam -> dark) alih-alih palet
// lampu-lalu-lintas merah/oranye/kuning dari sumber PDF, supaya tetap patuh
// aturan "red hanya satu momen tajam" di CLAUDE.md, siaga-tinggi cuma
// mengenai satu bulan (Maret), jadi tetap konsisten dengan aturan itu.
const STATUS_CELL_STYLE: Record<StatusMusimJeruk, string> = {
  "siaga-tinggi": "border-red-700/25 bg-red-50 text-red-700",
  waspada: "border-gold-600/25 bg-gold-50 text-gold-600",
  "musim-panen": "border-dark-900/15 bg-dark-50 text-dark-800",
};

const STATUS_DOT_STYLE: Record<StatusMusimJeruk, string> = {
  "siaga-tinggi": "bg-red-700",
  waspada: "bg-gold-500",
  "musim-panen": "bg-dark-800",
};

const STATUS_ORDER: StatusMusimJeruk[] = ["siaga-tinggi", "waspada", "musim-panen"];

export function KalenderMusimJeruk({ bulanList, statusDeskripsi, locale }: KalenderMusimJerukProps) {
  const bulanLabel = monthLabelsLong(locale);

  return (
    <div>
      <div className="grid grid-cols-4 gap-2 sm:grid-cols-6">
        {bulanList.map(({ bulan, status }) => (
          <div
            key={bulan}
            className={cn(
              "flex flex-col items-center gap-2 rounded-[4px] border px-2 py-4 text-center",
              STATUS_CELL_STYLE[status],
            )}
          >
            <span
              aria-hidden="true"
              className={cn("size-2 rounded-full", STATUS_DOT_STYLE[status])}
            />
            <span className="text-sm font-semibold tracking-wide uppercase">
              {bulanLabel[bulan].slice(0, 3)}
            </span>
          </div>
        ))}
      </div>

      <ul className="mt-8 grid gap-5 sm:grid-cols-3">
        {STATUS_ORDER.map((status) => (
          <li key={status} className="flex items-start gap-3">
            <span
              aria-hidden="true"
              className={cn("mt-1.5 size-2.5 shrink-0 rounded-full", STATUS_DOT_STYLE[status])}
            />
            <div>
              <p className="text-sm font-semibold text-dark-900">
                {statusMusimJerukLabel(status, locale)}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-cream-500">
                {statusDeskripsi[status]}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
