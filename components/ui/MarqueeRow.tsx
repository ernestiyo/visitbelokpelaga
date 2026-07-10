"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface MarqueeRowProps {
  children: ReactNode;
  speedMs?: number;
  className?: string;
}

/**
 * Baris auto-scroll horizontal tanpa akhir — children di-render dua kali
 * berdampingan supaya animation loop mulus. Reduced-motion sudah otomatis
 * ditangani oleh aturan global di globals.css (animation-duration di-nolkan).
 *
 * Tidak dipakai di homepage saat ini (arah "Editorial Travelogue" minim motion
 * kontinu) — sebelum dipakai lagi, tambahkan kembali `@keyframes marquee` +
 * `.animate-marquee` ke app/globals.css (dihapus karena jadi dead CSS).
 */
export function MarqueeRow({ children, speedMs = 30000, className }: MarqueeRowProps) {
  return (
    <div className={cn("overflow-hidden", className)}>
      <div
        className="flex w-max animate-marquee gap-6 hover:[animation-play-state:paused]"
        style={{ animationDuration: `${speedMs}ms` }}
      >
        <div className="flex shrink-0 gap-6">{children}</div>
        <div className="flex shrink-0 gap-6" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
