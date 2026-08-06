import { ImageResponse } from "next/og";
import { desaList } from "@/data/desa";
import { toLocale } from "@/lib/i18n";
import { OG_COLORS, OG_CONTENT_TYPE, OG_SIZE, ogFonts } from "@/lib/og";
import { localizedDesaList } from "@/translations/desa.en";

export const alt = "Profil desa wisata";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

const EYEBROW = { id: "Profil Desa Wisata", en: "Tourism Village Profile" };

export function generateStaticParams() {
  return desaList.map((desa) => ({ slug: desa.slug }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: localeParam, slug } = await params;
  const locale = toLocale(localeParam);
  const desa = localizedDesaList(locale).find((d) => d.slug === slug);
  const nama = desa?.nama ?? "Visit Belok Pelaga";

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
              fontSize: 26,
              fontWeight: 700,
              letterSpacing: 6,
              color: OG_COLORS.gold400,
              textTransform: "uppercase",
            }}
          >
            {EYEBROW[locale]}
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 24,
              fontSize: 88,
              lineHeight: 1.05,
              color: OG_COLORS.cream50,
            }}
          >
            {nama}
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
