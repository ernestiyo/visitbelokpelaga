import type { Locale } from "./i18n";

function intlLocale(locale: Locale): string {
  return locale === "en" ? "en-US" : "id-ID";
}

export function formatCurrencyIDR(value: number | null, locale: Locale): string {
  if (value === null) {
    return locale === "en" ? "Free" : "Gratis";
  }
  return new Intl.NumberFormat(intlLocale(locale), {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatNumber(value: number, locale: Locale): string {
  return new Intl.NumberFormat(intlLocale(locale)).format(value);
}

/** Skor/rating dengan 2 desimal tetap (mis. "4,60" bukan "4,6"), dipakai di /wisata-plus. */
export function formatSkor(value: number, locale: Locale): string {
  return new Intl.NumberFormat(intlLocale(locale), {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

/** iso: "YYYY-MM-DD" */
export function formatDateLong(iso: string, locale: Locale): string {
  const [y, m, d] = iso.split("-").map(Number);
  const date = new Date(y, m - 1, d);
  return new Intl.DateTimeFormat(intlLocale(locale), {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

/** 12 long month names, January-indexed (0=Jan). */
export function monthLabelsLong(locale: Locale): string[] {
  return Array.from({ length: 12 }, (_, month) =>
    new Intl.DateTimeFormat(intlLocale(locale), { month: "long" }).format(
      new Date(2024, month, 1),
    ),
  );
}

/** 7 short weekday names, Monday-first (0=Mon...6=Sun). */
export function weekdayLabelsMondayFirst(locale: Locale): string[] {
  // 2024-01-01 is a Monday.
  const base = new Date(2024, 0, 1);
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(base);
    d.setDate(base.getDate() + i);
    return new Intl.DateTimeFormat(intlLocale(locale), { weekday: "short" }).format(d);
  });
}

// jamBuka strings are mostly free-form ("08.00 - 18.00 WITA") and already
// legible to English readers as-is. Only the common standalone values are
// translated — compound conditional strings (day names in parentheses) are
// left as-is rather than risk a fragile/incorrect parse.
const JAM_BUKA_EN: Record<string, string> = {
  "24 jam": "24 hours",
  "Tidak tercantum": "Not listed",
};

export function localizeJamBuka(jamBuka: string, locale: Locale): string {
  if (locale === "id") return jamBuka;
  return JAM_BUKA_EN[jamBuka] ?? jamBuka;
}
