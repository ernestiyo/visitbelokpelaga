import type { LucideIcon } from "lucide-react";
import { Compass, Landmark, Leaf, Sprout } from "lucide-react";
import type { KategoriDestinasi } from "@/data/destinasi";
import { cn } from "@/lib/utils";

export interface KategoriStyle {
  icon: LucideIcon;
  className: string;
}

// Alam → dark (hijau tua identitas), Budaya → red (aksen ritual/pura),
// Agro → gold (hasil panen), Petualangan → cream (netral pembeda)
export const KATEGORI_STYLES: Record<KategoriDestinasi, KategoriStyle> = {
  Alam: {
    icon: Leaf,
    className: "border-dark-900/15 bg-dark-50 text-dark-800",
  },
  Budaya: {
    icon: Landmark,
    className: "border-red-700/20 bg-red-50 text-red-700",
  },
  Agro: {
    icon: Sprout,
    className: "border-gold-600/30 bg-gold-50 text-gold-600",
  },
  Petualangan: {
    icon: Compass,
    className: "border-cream-500/20 bg-cream-100 text-dark-700",
  },
};

export interface BadgeProps {
  kategori: KategoriDestinasi;
  className?: string;
}

export function Badge({ kategori, className }: BadgeProps) {
  const { icon: Icon, className: kategoriClassName } =
    KATEGORI_STYLES[kategori];

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-caption font-semibold tracking-wide uppercase",
        kategoriClassName,
        className,
      )}
    >
      <Icon className="size-3.5" strokeWidth={2.5} aria-hidden="true" />
      {kategori}
    </span>
  );
}
