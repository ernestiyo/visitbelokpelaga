import fs from "node:fs";
import path from "node:path";

export type OrnamenName =
  | "barong-complex"
  | "barong-face"
  | "corner-accent"
  | "crown"
  | "divider-horizontal-2"
  | "divider-horizontal-wide"
  | "divider-horizontal"
  | "divider-vertical"
  | "floral-vertical"
  | "lines-vertical"
  | "mahkota"
  | "mandala-lotus"
  | "mandala-simple"
  | "ornamen-vertical";

const cache = new Map<OrnamenName, string>();

/**
 * Baca file SVG ornamen, lepas fill="white" hardcode jadi fill="currentColor",
 * dan lepas width/height literal supaya ukuran sepenuhnya dikontrol CSS/className
 * dari elemen pembungkus (warna ikut currentColor, opacity ikut Tailwind text-color/alpha).
 */
export function readOrnamenSvg(name: OrnamenName): string {
  const cached = cache.get(name);
  if (cached) return cached;

  const filePath = path.join(process.cwd(), "public", "ornamen", `${name}.svg`);
  const raw = fs.readFileSync(filePath, "utf-8");

  const openTagMatch = raw.match(/^<svg[^>]*>/i);
  if (!openTagMatch) {
    cache.set(name, raw);
    return raw;
  }

  const openTag = openTagMatch[0];
  const rest = raw.slice(openTag.length);

  const cleanedOpenTag = openTag
    .replace(/\s(width|height)="[^"]*"/gi, "")
    .replace(/^<svg/i, '<svg width="100%" height="100%" preserveAspectRatio="xMidYMid meet"');

  const recoloredRest = rest.replace(/fill="white"/gi, 'fill="currentColor"');

  const result = cleanedOpenTag + recoloredRest;
  cache.set(name, result);
  return result;
}
