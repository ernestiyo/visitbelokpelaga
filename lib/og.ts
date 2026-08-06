import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Dipakai bersama oleh semua opengraph-image.tsx (app/[locale]/**) — kartu OG
// bertema teks di atas kanvas dark-900, meniru momen Hero (lihat CLAUDE.md,
// bagian Design System). Foto destinasi sengaja TIDAK disematkan: ImageResponse
// (Satori) membatasi bundle ke 500KB termasuk semua aset, sementara foto asli
// di public/images/legacy bisa 1-8MB — jauh di atas batas itu.
export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";

export const OG_COLORS = {
  dark900: "#081910",
  gold400: "#fad75a",
  cream50: "#fafaf8",
  cream200: "#eae7e0",
};

let sanggarFontCache: ArrayBuffer | null = null;

export async function loadSanggarFont(): Promise<ArrayBuffer> {
  if (!sanggarFontCache) {
    const buffer = await readFile(join(process.cwd(), "app/fonts/Sanggar.ttf"));
    sanggarFontCache = Uint8Array.from(buffer).buffer as ArrayBuffer;
  }
  return sanggarFontCache;
}

export async function ogFonts() {
  const sanggar = await loadSanggarFont();
  return [{ name: "Sanggar", data: sanggar, style: "normal" as const, weight: 700 as const }];
}
