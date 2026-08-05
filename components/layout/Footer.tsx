import Link from "next/link";
import type { Dictionary } from "@/dictionaries";
import type { Locale } from "@/lib/i18n";
import { localizedPath } from "@/lib/i18n";
import { localizedDesaList } from "@/translations/desa.en";

export interface FooterProps {
  locale: Locale;
  dict: Dictionary["footer"];
  navDict: Dictionary["nav"];
}

function formatKetinggian(minMdpl: number, maxMdpl: number, suffix: string): string {
  return minMdpl === maxMdpl ? `${minMdpl} ${suffix}` : `${minMdpl}-${maxMdpl} ${suffix}`;
}

export function Footer({ locale, dict, navDict }: FooterProps) {
  const desaList = localizedDesaList(locale);
  // Nav inti (Destinasi/Budaya/Gastronomi/Panduan/Peta) tetap jadi satu-satunya
  // isi "Jelajahi" supaya kolom itu murni navigasi wisata, bukan bercampur
  // dengan halaman info/program di kolom "Lainnya" — lihat catatan flow situs
  // di app/[locale]/pertanian/page.tsx.
  const siteLinks = navDict.items.map((item) => ({
    label: item.label,
    href: localizedPath(item.href, locale),
  }));
  const infoLinks = [
    { label: dict.tentangLabel, href: localizedPath("/tentang", locale) },
    { label: dict.pertanianLabel, href: localizedPath("/pertanian", locale) },
    { label: dict.wisataPlusLabel, href: localizedPath("/wisata-plus", locale) },
  ];

  return (
    <footer className="relative overflow-hidden bg-dark-900 text-cream-50">
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-gold-500 via-gold-400 to-dark-700" />

      <div className="mx-auto max-w-6xl px-6 py-16">
        <p className="max-w-2xl font-display text-2xl leading-snug text-cream-50 italic sm:text-3xl">
          {dict.quote}
        </p>

        <div className="mt-12 grid gap-12 border-t border-dark-700 pt-12 sm:grid-cols-3">
          <div>
            <h3 className="text-caption font-semibold tracking-[0.2em] text-cream-100/60 uppercase">
              {dict.jelajahi}
            </h3>
            <ul className="mt-4 flex flex-col gap-2.5">
              {siteLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-cream-100 transition-colors hover:text-gold-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-caption font-semibold tracking-[0.2em] text-cream-100/60 uppercase">
              {dict.duaDesa}
            </h3>
            <ul className="mt-4 flex flex-col gap-5">
              {desaList.map((desa) => (
                <li key={desa.slug}>
                  <Link href={localizedPath(`/desa/${desa.slug}`, locale)} className="group block">
                    <span className="font-display text-lg text-cream-50 transition-colors group-hover:text-gold-400">
                      {desa.nama}
                    </span>
                    <p className="mt-1 text-sm leading-relaxed text-cream-200">
                      {formatKetinggian(
                        desa.ketinggian.minMdpl,
                        desa.ketinggian.maxMdpl,
                        dict.mdplSuffix,
                      )}
                      {" · "}
                      {desa.komoditasUnggulan.slice(0, 2).join(", ")}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-caption font-semibold tracking-[0.2em] text-cream-100/60 uppercase">
              {dict.lainnyaLabel}
            </h3>
            <ul className="mt-4 flex flex-col gap-2.5">
              {infoLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-cream-100 transition-colors hover:text-gold-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-2 border-t border-dark-700 pt-8 text-sm text-cream-200/70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Visit Belok Pelaga. {dict.dibuatDalamRangka}{" "}
            <span className="text-cream-100">{dict.kknLabel}</span>.
          </p>
          <p className="text-cream-200/50">{dict.addressLine}</p>
        </div>
      </div>
    </footer>
  );
}
