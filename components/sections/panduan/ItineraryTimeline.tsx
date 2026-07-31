import Link from "next/link";
import type { Itinerary } from "@/data/panduan";
import type { Locale } from "@/lib/i18n";
import { resolveTujuanHref } from "@/lib/panduanLinks";
import { cn } from "@/lib/utils";

export function ItineraryTimeline({
  itinerary,
  locale,
}: {
  itinerary: Itinerary;
  locale: Locale;
}) {
  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="font-display text-title text-dark-900">{itinerary.judul}</h3>
        <span className="text-caption font-semibold tracking-wide text-gold-600 uppercase">
          {itinerary.durasiLabel}
        </span>
      </div>
      <p className="mt-1 text-sm text-cream-500">{itinerary.subjudul}</p>

      <div className="mt-8 space-y-10">
        {itinerary.blok.map((blok) => (
          <div key={blok.label}>
            {itinerary.blok.length > 1 && (
              <p className="mb-4 text-caption font-semibold tracking-[0.2em] text-dark-800 uppercase">
                {blok.label}
              </p>
            )}
            <ol className="border-l border-cream-200 pl-6">
              {blok.stops.map((stop, index) => {
                const href = resolveTujuanHref(stop.tujuan, locale);
                return (
                  <li
                    key={`${blok.label}-${stop.waktu}-${index}`}
                    className={cn("relative", index > 0 && "mt-6")}
                  >
                    <span className="absolute top-1.5 -left-[25px] h-2.5 w-2.5 rounded-full border-2 border-gold-500 bg-cream-50" />
                    <span className="block text-caption font-semibold tracking-wide text-gold-600 uppercase">
                      {stop.waktu}
                    </span>
                    {href ? (
                      <Link
                        href={href}
                        className="mt-0.5 block text-base font-medium text-dark-900 underline decoration-gold-400/50 decoration-2 underline-offset-4 hover:decoration-gold-400"
                      >
                        {stop.judul}
                      </Link>
                    ) : (
                      <span className="mt-0.5 block text-base font-medium text-dark-900">
                        {stop.judul}
                      </span>
                    )}
                  </li>
                );
              })}
            </ol>
          </div>
        ))}
      </div>
    </div>
  );
}
