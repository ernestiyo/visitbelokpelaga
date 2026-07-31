export type Locale = "id" | "en";

export const LOCALES: Locale[] = ["id", "en"];
export const DEFAULT_LOCALE: Locale = "id";

/**
 * Next.js types the `[locale]` route param as a generic `string` (it can't
 * know our two-value union at the routing-type-generation level). Runtime
 * values are always "id" or "en" though — proxy.ts only ever rewrites to
 * /id/... or leaves an explicit /en/... path untouched, and any other value
 * 404s before a page component runs. Narrow it once at the params boundary
 * with this instead of scattering `as Locale` casts through every page.
 */
export function toLocale(value: string): Locale {
  return value as Locale;
}

function hasEnPrefix(pathname: string): boolean {
  return pathname === "/en" || pathname.startsWith("/en/");
}

/**
 * Turn a canonical (locale-less) path into the locale-correct public path.
 * Indonesian is unprefixed (default); English is prefixed with /en.
 * Used server-side for metadata/sitemap generation.
 */
export function localizedPath(path: string, locale: Locale): string {
  const normalized = path === "" ? "/" : path;
  if (locale === DEFAULT_LOCALE) return normalized;
  return normalized === "/" ? "/en" : `/en${normalized}`;
}

/**
 * Given the browser's current pathname (which may already carry /en),
 * return the equivalent path under the target locale. Used by the Navbar
 * language switcher so it links to the same page, not just the homepage.
 */
export function switchLocalePath(pathname: string, targetLocale: Locale): string {
  const stripped = hasEnPrefix(pathname) ? pathname.slice(3) || "/" : pathname;
  return localizedPath(stripped, targetLocale);
}
