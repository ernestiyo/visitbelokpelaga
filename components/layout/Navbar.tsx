"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Wordmark } from "@/components/ui/Wordmark";
import { getDictionary } from "@/dictionaries";
import type { Locale } from "@/lib/i18n";
import { localizedPath, switchLocalePath } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const LOCALES: Locale[] = ["id", "en"];
const LOCALE_NAME: Record<Locale, string> = { id: "Bahasa Indonesia", en: "English" };

export interface NavbarProps {
  /** Paksa mode navbar transparan-di-atas-hero-gelap. Default: auto-deteksi dari pathname beranda */
  heroMode?: boolean;
  /** Markup SVG crown.svg (sudah di-recolor ke currentColor), dibaca di server lewat readOrnamenSvg */
  crownSvg: string;
  locale: Locale;
}

// Dictionaries hold interpolation functions (mis. ariaSwitchLocale), yang
// tidak bisa dikirim sebagai prop dari Server ke Client Component (React
// hanya bisa serialize data, bukan function). Navbar client component ini
// jadi resolve dictionary-nya sendiri dari `locale`, bukan menerima objek
// dict lewat prop dari layout.
export function Navbar({ heroMode, crownSvg, locale }: NavbarProps) {
  const dict = getDictionary(locale).nav;
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    function onScroll() {
      setIsScrolled(window.scrollY > 8);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const homeHref = localizedPath("/", locale);
  // /budaya dan /pertanian juga punya hero dark full-bleed (lihat pengecualian
  // Hero di CLAUDE.md), jadi navbar-nya transparan di awal seperti homepage.
  const budayaHref = localizedPath("/budaya", locale);
  const pertanianHref = localizedPath("/pertanian", locale);
  const isHeroPage =
    heroMode ?? (pathname === homeHref || pathname === budayaHref || pathname === pertanianHref);
  // showLight = navbar solid cream (default). false = transparan di atas hero gelap.
  const showLight = !isHeroPage || isScrolled;

  function closeMobileMenu() {
    setIsMobileOpen(false);
  }

  function isActive(href: string) {
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  const navTextMuted = showLight ? "text-cream-500" : "text-cream-100";
  const navTextStrong = showLight ? "text-dark-800" : "text-cream-50";
  const navHover = showLight ? "hover:text-dark-800" : "hover:text-cream-50";

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300",
        showLight
          ? "border-cream-200 bg-cream-50"
          : "border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-5 md:px-8 lg:px-16">
        <Link href={homeHref} aria-label={dict.ariaBeranda}>
          <Wordmark variant={showLight ? "dark" : "light"} size="sm" className="md:text-2xl" />
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {dict.items.map((item) => {
            const href = localizedPath(item.href, locale);
            return (
              <Link
                key={item.href}
                href={href}
                className={cn(
                  "relative py-2 text-sm font-medium tracking-wide transition-colors",
                  isActive(href)
                    ? cn(
                        navTextStrong,
                        "after:absolute after:-bottom-0.5 after:left-0 after:h-[2px] after:w-full after:rounded-full after:bg-gold-400 after:content-['']",
                      )
                    : cn(navTextMuted, navHover),
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <div
            className={cn(
              "flex items-center gap-1 rounded-full border p-1 text-xs font-semibold",
              showLight ? "border-cream-200" : "border-cream-50/30",
            )}
          >
            {LOCALES.map((code) => (
              <Link
                key={code}
                href={switchLocalePath(pathname, code)}
                aria-label={dict.ariaSwitchLocale(LOCALE_NAME[code])}
                aria-current={code === locale ? "true" : undefined}
                className={cn(
                  "flex h-7 min-w-7 items-center justify-center rounded-full transition-colors",
                  code === locale ? "bg-gold-400 text-dark-900" : navTextMuted,
                )}
              >
                {code.toUpperCase()}
              </Link>
            ))}
          </div>
        </div>

        <button
          type="button"
          className={cn(
            "inline-flex h-11 w-11 items-center justify-center rounded-full md:hidden",
            navTextStrong,
          )}
          onClick={() => setIsMobileOpen(true)}
          aria-label={dict.ariaBukaMenu}
          aria-expanded={isMobileOpen}
        >
          <Menu className="size-6" aria-hidden="true" />
        </button>
      </div>

      {isMobileOpen && (
        <div className="fixed inset-0 z-50 flex flex-col overflow-hidden bg-dark-900 md:hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-0 bottom-0 h-72 w-72 text-white/8"
            dangerouslySetInnerHTML={{ __html: crownSvg }}
          />

          <div className="relative flex items-center justify-between px-5 py-4">
            <Wordmark variant="light" size="sm" />
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full text-cream-50"
              onClick={closeMobileMenu}
              aria-label={dict.ariaTutupMenu}
            >
              <X className="size-6" aria-hidden="true" />
            </button>
          </div>

          <nav className="relative flex flex-1 flex-col justify-center gap-2 px-5">
            {dict.items.map((item) => {
              const href = localizedPath(item.href, locale);
              return (
                <Link
                  key={item.href}
                  href={href}
                  onClick={closeMobileMenu}
                  className={cn(
                    "flex min-h-11 items-center rounded-xl px-3 font-display text-3xl text-cream-100 transition-colors",
                    isActive(href) && "text-gold-400",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="relative flex items-center gap-2 px-5 pb-8">
            {LOCALES.map((code) => (
              <Link
                key={code}
                href={switchLocalePath(pathname, code)}
                onClick={closeMobileMenu}
                aria-label={dict.ariaSwitchLocale(LOCALE_NAME[code])}
                aria-current={code === locale ? "true" : undefined}
                className={cn(
                  "flex h-11 min-w-11 items-center justify-center rounded-full border px-4 text-sm font-semibold transition-colors",
                  code === locale
                    ? "border-gold-400 bg-gold-400 text-dark-900"
                    : "border-cream-50/30 text-cream-100",
                )}
              >
                {code.toUpperCase()}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
