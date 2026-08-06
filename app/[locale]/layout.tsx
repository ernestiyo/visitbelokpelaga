import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata } from "next";
import { Konkhmer_Sleokchher } from "next/font/google";
import localFont from "next/font/local";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { getDictionary } from "@/dictionaries";
import { LOCALES, toLocale } from "@/lib/i18n";
import { SITE_URL } from "@/lib/metadata";
import { readOrnamenSvg } from "@/lib/ornamen";
import "../globals.css";

const konkhmerSleokchher = Konkhmer_Sleokchher({
  variable: "--font-konkhmer-sleokchher",
  subsets: ["latin"],
  weight: ["400"],
});

const sanggar = localFont({
  src: "../fonts/Sanggar.ttf",
  variable: "--font-sanggar",
});

interface LocaleLayoutProps {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const locale = toLocale((await params).locale);

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default:
        locale === "en"
          ? "Visit Belok Pelaga: Pelaga & Belok/Sidan Tourism Villages, Badung, Bali"
          : "Visit Belok Pelaga: Desa Wisata Pelaga & Belok/Sidan, Badung, Bali",
      template: "%s | Visit Belok Pelaga",
    },
    description:
      locale === "en"
        ? "Explore Pelaga and Belok/Sidan tourism villages in Kecamatan Petang, Badung Regency, Bali: waterfalls, coffee and citrus farms, marigold fields, and highland trekking trails."
        : "Jelajahi Desa Wisata Pelaga dan Belok/Sidan di Kecamatan Petang, Kabupaten Badung, Bali: air terjun, kebun kopi dan jeruk, ladang bunga gumitir, hingga jalur trekking dataran tinggi.",
    verification: {
      google: "OMK-r-jrOc4h-RUvJZz4S5PXpxtk7z_63UpyREmJJaM",
    },
  };
}

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const locale = toLocale((await params).locale);
  const dict = getDictionary(locale);
  const crownSvg = readOrnamenSvg("crown");

  return (
    <html
      lang={locale}
      className={`${konkhmerSleokchher.variable} ${sanggar.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <Navbar crownSvg={crownSvg} locale={locale} />
        <main className="flex-1 pt-18">{children}</main>
        <Footer locale={locale} dict={dict.footer} navDict={dict.nav} />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
