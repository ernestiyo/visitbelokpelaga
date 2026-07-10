import { cn } from "@/lib/utils";

export type WordmarkVariant = "dark" | "light";
export type WordmarkSize = "sm" | "md" | "lg";

export interface WordmarkProps {
  variant?: WordmarkVariant;
  size?: WordmarkSize;
  className?: string;
}

const SIZE_STYLES: Record<WordmarkSize, string> = {
  sm: "text-lg",
  md: "text-2xl",
  lg: "text-4xl",
};

export function Wordmark({ variant = "dark", size = "md", className }: WordmarkProps) {
  const visitColor = variant === "light" ? "text-gold-400" : "text-[#9e9e8e]";
  const belokpelagaColor = variant === "light" ? "text-cream-50" : "text-dark-900";

  return (
    <span className={cn("inline-flex items-baseline", SIZE_STYLES[size], className)}>
      <span className={cn("font-sans font-normal", visitColor)}>visit</span>
      <span className={cn("font-display font-bold italic", belokpelagaColor)}>
        belokpelaga
      </span>
    </span>
  );
}
