import { ImageResponse } from "next/og";
import { LOCALES, toLocale } from "@/lib/i18n";
import { OG_COLORS, OG_CONTENT_TYPE, OG_SIZE, ogFonts } from "@/lib/og";

export const alt = "Visit Belok Pelaga";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

const COPY = {
  id: { line1: "Desa Wisata", line2: "Pelaga & Belok/Sidan" },
  en: { line1: "Tourism Villages", line2: "Pelaga & Belok/Sidan" },
};

export default async function Image({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const locale = toLocale((await params).locale);
  const copy = COPY[locale];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: OG_COLORS.dark900,
          padding: "80px",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: 28,
              fontWeight: 700,
              letterSpacing: 6,
              color: OG_COLORS.gold400,
              textTransform: "uppercase",
            }}
          >
            Visit Belok Pelaga
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              marginTop: 28,
              color: OG_COLORS.cream50,
              lineHeight: 1.05,
            }}
          >
            <span style={{ fontSize: 64 }}>{copy.line1}</span>
            <span style={{ fontSize: 88 }}>{copy.line2}</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", width: 120, height: 4, backgroundColor: OG_COLORS.gold400 }} />
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginTop: 24,
              fontSize: 26,
              color: OG_COLORS.cream200,
            }}
          >
            <span style={{ display: "flex" }}>Kecamatan Petang, Kabupaten Badung, Bali</span>
            <span style={{ display: "flex" }}>visitbelokpelaga.com</span>
          </div>
        </div>
      </div>
    ),
    { ...OG_SIZE, fonts: await ogFonts() },
  );
}
