import { Bike, Church, Mountain, Sprout } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import { ImageWithLoader } from "@/components/ui/ImageWithLoader";
import type { AktivitasLintasDesa } from "@/data/panduan";
import type { Locale } from "@/lib/i18n";
import type { LegacyPhoto } from "@/lib/legacyPhotos";
import { resolveTujuanHref, resolveTujuanLabel } from "@/lib/panduanLinks";

const AKTIVITAS_ICON: Record<string, LucideIcon> = {
  trekking: Mountain,
  bersepeda: Bike,
  agrowisata: Sprout,
  "wisata-spiritual": Church,
};

export function AktivitasCard({
  aktivitas,
  foto,
  locale,
}: {
  aktivitas: AktivitasLintasDesa;
  foto?: LegacyPhoto;
  locale: Locale;
}) {
  const Icon = AKTIVITAS_ICON[aktivitas.slug] ?? Mountain;

  return (
    <article className="group relative rounded-[4px] border border-cream-200 bg-cream-50 p-6 lg:p-8">
      {foto && (
        <div className="pointer-events-none absolute -top-4 -right-4 hidden h-20 w-20 rotate-6 overflow-hidden rounded-[4px] border-4 border-cream-50 shadow-lg transition-transform duration-500 group-hover:rotate-0 sm:block lg:h-24 lg:w-24">
          <ImageWithLoader src={foto.src} alt={foto.alt} fill sizes="96px" className="object-cover" />
        </div>
      )}
      <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-dark-900 text-cream-50">
        <Icon size={18} strokeWidth={2} aria-hidden="true" />
      </span>
      <h3 className="mt-4 font-display text-title text-dark-900">{aktivitas.judul}</h3>
      <p className="mt-2 text-sm leading-relaxed text-cream-500">{aktivitas.ringkasan}</p>

      {aktivitas.poin.length > 0 && (
        <dl className="mt-6 space-y-4 border-t border-cream-200 pt-6">
          {aktivitas.poin.map((poin) => (
            <div key={poin.label}>
              <dt className="flex flex-wrap items-baseline gap-2 font-semibold text-dark-800">
                {poin.label}
                {poin.durasi && (
                  <span className="text-caption font-semibold tracking-wide text-gold-600 uppercase">
                    {poin.durasi}
                  </span>
                )}
              </dt>
              <dd className="mt-1 text-sm leading-relaxed text-cream-500">
                {poin.deskripsi}
              </dd>
            </div>
          ))}
        </dl>
      )}

      {aktivitas.tips.length > 0 && (
        <ul className="mt-6 space-y-2 border-t border-cream-200 pt-6 text-sm text-dark-700">
          {aktivitas.tips.map((tip) => (
            <li key={tip} className="flex gap-2">
              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-gold-500" />
              {tip}
            </li>
          ))}
        </ul>
      )}

      {aktivitas.tujuanTerkait.length > 0 && (
        <div className="mt-6 flex flex-wrap gap-2 border-t border-cream-200 pt-6">
          {aktivitas.tujuanTerkait.map((tujuan) => {
            const href = resolveTujuanHref(tujuan, locale);
            const label = resolveTujuanLabel(tujuan, locale);
            if (!href) return null;
            return (
              <Link
                key={label}
                href={href}
                className="rounded-full border border-cream-200 px-3 py-1 text-caption font-semibold tracking-wide text-dark-700 uppercase transition-colors hover:border-gold-500 hover:text-gold-600"
              >
                {label}
              </Link>
            );
          })}
        </div>
      )}
    </article>
  );
}
