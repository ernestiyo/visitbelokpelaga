"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { ImageWithLoader } from "./ImageWithLoader";

export interface ParallaxImageProps {
  src: string;
  alt: string;
  /** WAJIB sertakan posisi (relative/absolute) — komponen ini sengaja tidak
   * memaksakan salah satunya supaya tidak bentrok dengan className caller
   * (mis. "absolute inset-0" di atas parent yang sudah relative). */
  className?: string;
  /** Jarak translateY maksimum dalam px saat elemen melewati viewport */
  intensity?: number;
  sizes?: string;
  /** Warna skeleton loader — "dark" untuk section dark-900 (mis. Hero) */
  tone?: "light" | "dark";
  /** true untuk foto LCP di atas fold (mis. Hero halaman) — matikan lazy-load.
   * Next 16 di proyek ini deprecate prop `priority`; ganti `loading="eager"` +
   * `fetchPriority="high"` (lihat node_modules/next/dist/docs .../image.md). */
  eager?: boolean;
}

export function ParallaxImage({
  src,
  alt,
  className,
  intensity = 40,
  sizes = "100vw",
  tone = "light",
  eager = false,
}: ParallaxImageProps) {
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

    function updateTransform() {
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
      const translateY = (progress - 0.5) * 2 * intensity;
      layer.style.transform = `translateY(${translateY}px) scale(1.15)`;
    }

    function onScroll() {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(updateTransform);
    }

    updateTransform();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [intensity]);

  return (
    <div ref={containerRef} className={cn("overflow-hidden", className)}>
      <div ref={layerRef} className="absolute inset-0">
        <ImageWithLoader
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          tone={tone}
          className="object-cover"
          loading={eager ? "eager" : undefined}
          fetchPriority={eager ? "high" : undefined}
        />
      </div>
    </div>
  );
}
