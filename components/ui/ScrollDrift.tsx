"use client";

import { useEffect, useRef, type ReactNode } from "react";

export interface ScrollDriftProps {
  children: ReactNode;
  className?: string;
  /** total px drift vertikal sepanjang elemen melintasi viewport (+/-), default 0 */
  y?: number;
  /** total px drift horizontal, default 0 */
  x?: number;
  /** total derajat rotasi sepanjang scroll, default 0 */
  rotate?: number;
  /** delta scale, mis. 0.15 = scale bergerak antara 0.85 dan 1.15, default 0 */
  scale?: number;
}

/**
 * Gerak murni fungsi posisi scroll saat ini — bergerak saat scroll, diam
 * saat berhenti, otomatis kembali ke posisi awal saat scroll ke atas
 * (bukan reveal sekali jalan seperti RevealOnView). Dipakai untuk aksen
 * dekoratif (angka, ornamen, label) yang boleh terasa lebih "hidup".
 */
export function ScrollDrift({
  children,
  className,
  y = 0,
  x = 0,
  rotate = 0,
  scale = 0,
}: ScrollDriftProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const layer = layerRef.current;
    if (!container || !layer) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReducedMotion) return;

    let rafId: number | null = null;

    function update() {
      rafId = null;
      if (!container || !layer) return;

      const rect = container.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const progress = Math.min(
        Math.max(
          (viewportHeight - rect.top) / (viewportHeight + rect.height),
          0,
        ),
        1,
      );
      const centered = (progress - 0.5) * 2;

      const transforms: string[] = [];
      if (y) transforms.push(`translateY(${(centered * y).toFixed(2)}px)`);
      if (x) transforms.push(`translateX(${(centered * x).toFixed(2)}px)`);
      if (rotate) transforms.push(`rotate(${(centered * rotate).toFixed(2)}deg)`);
      if (scale) transforms.push(`scale(${(1 + centered * scale).toFixed(3)})`);

      layer.style.transform = transforms.join(" ");
    }

    function onScroll() {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(update);
    }

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [x, y, rotate, scale]);

  return (
    <div ref={containerRef} className={className}>
      <div ref={layerRef} className="h-full w-full will-change-transform">
        {children}
      </div>
    </div>
  );
}
