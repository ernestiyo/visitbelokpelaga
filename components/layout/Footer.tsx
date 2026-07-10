import Link from "next/link";
import { desaList } from "@/data/desa";

const SITE_LINKS = [
  { label: "Destinasi", href: "/destinasi" },
  { label: "Budaya", href: "/budaya" },
  { label: "Gastronomi", href: "/gastronomi" },
  { label: "Panduan", href: "/panduan" },
  { label: "Peta", href: "/peta" },
  { label: "Tentang KKN-PPM UGM 2026", href: "/tentang" },
];

function formatKetinggian(minMdpl: number, maxMdpl: number): string {
  return minMdpl === maxMdpl ? `${minMdpl} mdpl` : `${minMdpl}-${maxMdpl} mdpl`;
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-dark-900 text-cream-50">
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-gold-500 via-gold-400 to-dark-700" />

      <div className="mx-auto max-w-6xl px-6 py-16">
        <p className="max-w-2xl font-display text-2xl leading-snug text-cream-50 italic sm:text-3xl">
          Setiap tikungan menuju Petang menyimpan cerita sendiri — inilah
          sebagian yang bisa Anda temukan di Pelaga dan Belok/Sidan.
        </p>

        <div className="mt-12 grid gap-12 border-t border-dark-700 pt-12 sm:grid-cols-2">
          <div>
            <h3 className="text-caption font-semibold tracking-[0.2em] text-cream-100/60 uppercase">
              Jelajahi
            </h3>
            <ul className="mt-4 flex flex-col gap-2.5">
              {SITE_LINKS.map((link) => (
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
              Dua Desa
            </h3>
            <ul className="mt-4 flex flex-col gap-5">
              {desaList.map((desa) => (
                <li key={desa.slug}>
                  <Link href={`/desa/${desa.slug}`} className="group block">
                    <span className="font-display text-lg text-cream-50 transition-colors group-hover:text-gold-400">
                      {desa.nama}
                    </span>
                    <p className="mt-1 text-sm leading-relaxed text-cream-200">
                      {formatKetinggian(
                        desa.ketinggian.minMdpl,
                        desa.ketinggian.maxMdpl,
                      )}
                      {" · "}
                      {desa.komoditasUnggulan.slice(0, 2).join(", ")}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-2 border-t border-dark-700 pt-8 text-sm text-cream-200/70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Visit Belok Pelaga. Dibuat dalam
            rangka <span className="text-cream-100">KKN-PPM UGM 2026</span>.
          </p>
          <p className="text-cream-200/50">
            Desa Pelaga & Desa Belok/Sidan, Kecamatan Petang, Kabupaten
            Badung, Bali
          </p>
        </div>
      </div>
    </footer>
  );
}
