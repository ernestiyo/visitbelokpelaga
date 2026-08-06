import { ImageResponse } from "next/og";
import { destinasiList } from "@/data/destinasi";
import { getDictionary } from "@/dictionaries";
import { toLocale } from "@/lib/i18n";
import { kategoriDestinasiLabel } from "@/lib/labels";
import { OG_COLORS, OG_CONTENT_TYPE, OG_SIZE, ogFonts } from "@/lib/og";
import { localizedDestinasiList } from "@/translations/destinasi.en";

export const alt = "Destinasi wisata di Pelaga & Belok/Sidan";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export function generateStaticParams() {
  return destinasiList.map((destinasi) => ({ desa: destinasi.desa, slug: destinasi.slug }));
}

export default async function Image({
  params,
}: {
  params: Promise<{ locale: string; desa: string; slug: string }>;
}) {
  const { locale: localeParam, desa, slug } = await params;
  const locale = toLocale(localeParam);
  const dict = getDictionary(locale);
  const destinasi = localizedDestinasiList(locale).find(
    (d) => d.desa === desa && d.slug === slug,
  );

  const eyebrow = destinasi ? kategoriDestinasiLabel(destinasi.kategori, locale) : "";
  const desaLabel = destinasi ? dict.common.desaLabel[destinasi.desa] : "";
  const nama = destinasi?.nama ?? "Visit Belok Pelaga";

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
            {eyebrow}
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 24,
              fontSize: nama.length > 24 ? 68 : 84,
              lineHeight: 1.05,
              color: OG_COLORS.cream50,
              maxWidth: 1000,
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
            <span style={{ display: "flex" }}>{desaLabel} · Visit Belok Pelaga</span>
            <span style={{ display: "flex" }}>visitbelokpelaga.com</span>
          </div>
        </div>
      </div>
    ),
    { ...OG_SIZE, fonts: await ogFonts() },
  );
}
