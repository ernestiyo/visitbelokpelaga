import type { Metadata } from "next";
import { Konkhmer_Sleokchher } from "next/font/google";
import localFont from "next/font/local";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { readOrnamenSvg } from "@/lib/ornamen";
import "./globals.css";

const konkhmerSleokchher = Konkhmer_Sleokchher({
  variable: "--font-konkhmer-sleokchher",
  subsets: ["latin"],
  weight: ["400"],
});

const sanggar = localFont({
  src: "./fonts/Sanggar.ttf",
  variable: "--font-sanggar",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://visitbelokpelaga.com"),
  title: {
    default: "Visit Belok Pelaga — Desa Wisata Pelaga & Belok/Sidan, Badung, Bali",
    template: "%s | Visit Belok Pelaga",
  },
  description:
    "Jelajahi Desa Wisata Pelaga dan Belok/Sidan di Kecamatan Petang, Kabupaten Badung, Bali — air terjun, kebun kopi dan jeruk, ladang bunga gumitir, hingga jalur trekking dataran tinggi.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const crownSvg = readOrnamenSvg("crown");

  return (
    <html
      lang="id"
      className={`${konkhmerSleokchher.variable} ${sanggar.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <Navbar crownSvg={crownSvg} />
        <main className="flex-1 pt-18">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
