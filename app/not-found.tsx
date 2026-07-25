import type { Metadata } from "next";
import Link from "next/link";
import { Compass } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Ornamen } from "@/components/ui/Ornamen";
import { RevealOnView } from "@/components/ui/RevealOnView";
import { ScrollDrift } from "@/components/ui/ScrollDrift";
import { SectionRule } from "@/components/ui/SectionRule";

export const metadata: Metadata = {
  title: "Halaman Tidak Ditemukan",
  description:
    "Halaman yang dicari tidak ditemukan. Kembali ke beranda atau jelajahi destinasi wisata Desa Pelaga dan Belok/Sidan.",
  robots: { index: false, follow: true },
};

const QUICK_LINKS = [
  { href: "/destinasi", label: "Destinasi" },
  { href: "/desa/pelaga", label: "Desa Pelaga" },
  { href: "/desa/belok-sidan", label: "Desa Belok/Sidan" },
  { href: "/peta", label: "Peta Kawasan" },
];

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-cream-50 px-5 py-20 md:px-8 lg:px-16 lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-0 z-0 -translate-y-1/2 translate-x-1/4 select-none font-display text-[16rem] leading-none font-bold text-dark-900/[0.04] lg:text-[26rem]"
      >
        404
      </div>

      <div className="pointer-events-none absolute top-24 left-0 z-0 hidden h-40 w-40 -translate-x-1/3 text-gold-500/15 lg:block">
        <ScrollDrift rotate={-40} y={40} className="h-full w-full">
          <Ornamen name="mandala-simple" className="h-full w-full" />
        </ScrollDrift>
      </div>

      <div className="relative mx-auto max-w-2xl">
        <SectionRule ornament="divider-horizontal" label="Halaman Tidak Ditemukan" />

        <RevealOnView variant="fade-up" delayMs={100}>
          <h1 className="mt-6 font-display text-display text-dark-900 sm:text-hero">
            Jalur Ini Belum Ada di Peta Kami
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-cream-500">
            Halaman yang Anda cari tidak ditemukan — mungkin tautannya sudah
            berubah, atau alamatnya keliru ketik. Mari kembali ke jalur yang
            benar.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Button href="/" variant="primary" size="lg">
              Kembali ke Beranda
            </Button>
            <Button
              href="/destinasi"
              variant="secondary"
              size="lg"
              iconLeft={<Compass className="size-5" aria-hidden="true" />}
            >
              Jelajahi Destinasi
            </Button>
          </div>
        </RevealOnView>

        <RevealOnView variant="fade" delayMs={200} className="mt-16">
          <SectionRule ornament="divider-horizontal" color="dark-900" />
          <nav aria-label="Tautan cepat" className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
            {QUICK_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-semibold text-dark-900 underline decoration-gold-400 decoration-2 underline-offset-4 transition-colors hover:text-gold-600"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </RevealOnView>
      </div>
    </section>
  );
}
