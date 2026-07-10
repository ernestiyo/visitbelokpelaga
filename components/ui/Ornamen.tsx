import { readOrnamenSvg, type OrnamenName } from "@/lib/ornamen";

export interface OrnamenProps {
  name: OrnamenName;
  className?: string;
}

/**
 * Render dekorasi SVG dari /public/ornamen inline (bukan <img>) supaya warnanya
 * bisa dikontrol lewat CSS currentColor — set warna & opacity via className
 * (contoh: "text-white/10", "text-dark-900/6", "text-gold-400/30").
 */
export function Ornamen({ name, className }: OrnamenProps) {
  const svgMarkup = readOrnamenSvg(name);

  return (
    <div
      aria-hidden="true"
      className={className}
      dangerouslySetInnerHTML={{ __html: svgMarkup }}
    />
  );
}
