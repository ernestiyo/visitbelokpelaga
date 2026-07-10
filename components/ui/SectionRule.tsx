import type { OrnamenName } from "@/lib/ornamen";
import { cn } from "@/lib/utils";
import { Ornamen } from "./Ornamen";
import { RevealOnView } from "./RevealOnView";

export interface SectionRuleProps {
  ornament: OrnamenName;
  label?: string;
  color?: "gold-400" | "dark-900" | "cream-500";
  orientation?: "horizontal" | "vertical";
  className?: string;
}

const COLOR_CLASSES: Record<NonNullable<SectionRuleProps["color"]>, string> = {
  "gold-400": "text-gold-400",
  "dark-900": "text-dark-900/10",
  "cream-500": "text-cream-500",
};

/**
 * Ornamen kecil dipakai sebagai bullet/rule/pemisah section — bukan
 * watermark/background besar. Ini adalah unit ornamen standar untuk
 * arah "Editorial Travelogue" (lihat CLAUDE.md).
 */
export function SectionRule({
  ornament,
  label,
  color = "gold-400",
  orientation = "horizontal",
  className,
}: SectionRuleProps) {
  return (
    <RevealOnView
      variant="fade-float"
      durationMs={600}
      className={cn(
        "flex items-center gap-3",
        orientation === "vertical" && "flex-col",
        className,
      )}
    >
      <Ornamen
        name={ornament}
        className={cn(
          COLOR_CLASSES[color],
          orientation === "horizontal" ? "h-4 w-12" : "h-12 w-4",
        )}
      />
      {label && (
        <span className="text-caption tracking-[0.2em] text-cream-500 uppercase">
          {label}
        </span>
      )}
    </RevealOnView>
  );
}
