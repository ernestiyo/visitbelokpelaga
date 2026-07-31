"use client";

import { Compass } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { RevealOnView } from "@/components/ui/RevealOnView";
import { ScrollDrift } from "@/components/ui/ScrollDrift";
import { getDictionary } from "@/dictionaries";
import type { Locale } from "@/lib/i18n";
import { localizedPath } from "@/lib/i18n";

// not-found.tsx (App Router file convention) is rendered without props, so
// there's no server-side access to params.locale here — the docs explicitly
// call out usePathname() as the supported way to make it locale-aware. That
// also means the Ornamen decorations (which read SVG files via fs, a
// server-only op) must be pre-rendered by the server parent and handed down
// as ReactNode props, same pattern as KalenderAcara/PetaExplorer.
function detectLocale(pathname: string): Locale {
  return pathname === "/en" || pathname.startsWith("/en/") ? "en" : "id";
}

export interface NotFoundContentProps {
  decorativeOrnament: ReactNode;
  ruleOrnamentGold: ReactNode;
  ruleOrnamentDark: ReactNode;
}

export function NotFoundContent({
  decorativeOrnament,
  ruleOrnamentGold,
  ruleOrnamentDark,
}: NotFoundContentProps) {
  const pathname = usePathname();
  const locale = detectLocale(pathname);
  const dict = getDictionary(locale);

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
          {decorativeOrnament}
        </ScrollDrift>
      </div>

      <div className="relative mx-auto max-w-2xl">
        <RevealOnView variant="fade-float" durationMs={600} className="flex items-center gap-3">
          {ruleOrnamentGold}
          <span className="text-caption tracking-[0.2em] text-cream-500 uppercase">
            {dict.notFound.label}
          </span>
        </RevealOnView>

        <RevealOnView variant="fade-up" delayMs={100}>
          <h1 className="mt-6 font-display text-display text-dark-900 sm:text-hero">
            {dict.notFound.h1}
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-cream-500">
            {dict.notFound.paragraph}
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Button href={localizedPath("/", locale)} variant="primary" size="lg">
              {dict.notFound.ctaBeranda}
            </Button>
            <Button
              href={localizedPath("/destinasi", locale)}
              variant="secondary"
              size="lg"
              iconLeft={<Compass className="size-5" aria-hidden="true" />}
            >
              {dict.common.ctaJelajahiDestinasi}
            </Button>
          </div>
        </RevealOnView>

        <RevealOnView variant="fade" delayMs={200} className="mt-16">
          <div className="flex items-center gap-3">{ruleOrnamentDark}</div>
          <nav aria-label={dict.notFound.quickLinksAria} className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
            {dict.notFound.quickLinks.map((link) => (
              <Link
                key={link.href}
                href={localizedPath(link.href, locale)}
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
