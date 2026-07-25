"use client";

import Image from "next/image";
import { useEffect, useState, type ReactNode } from "react";
import type { LegacyPhoto } from "@/lib/legacyPhotos";
import { cn } from "@/lib/utils";

const INTERVAL_MS = 3000;

export interface HidanganPhotoCarouselProps {
  photos: LegacyPhoto[];
  priority?: boolean;
  sizes?: string;
  /** Ditampilkan saat foto belum tersedia sama sekali untuk hidangan ini */
  placeholder: ReactNode;
}

/** Foto bergantian tiap 3 detik lewat crossfade — hanya aktif kalau hidangan
 * punya lebih dari satu foto, dan berhenti otomatis untuk prefers-reduced-motion. */
export function HidanganPhotoCarousel({
  photos,
  priority = false,
  sizes = "(min-width: 1024px) 83vw, 100vw",
  placeholder,
}: HidanganPhotoCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (photos.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const id = setInterval(() => {
      setActiveIndex((current) => (current + 1) % photos.length);
    }, INTERVAL_MS);
    return () => clearInterval(id);
  }, [photos.length]);

  if (photos.length === 0) {
    return <>{placeholder}</>;
  }

  return (
    <>
      {photos.map((foto, index) => (
        <Image
          key={foto.src}
          src={foto.src}
          alt={foto.alt}
          fill
          sizes={sizes}
          priority={priority && index === 0}
          className={cn(
            "object-cover transition-opacity duration-1000 ease-in-out",
            index === activeIndex ? "opacity-100" : "opacity-0",
          )}
        />
      ))}

      {photos.length > 1 && (
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-3 z-10 flex justify-center gap-1.5"
        >
          {photos.map((foto, index) => (
            <span
              key={foto.src}
              className={cn(
                "h-1.5 rounded-full bg-cream-50 transition-all duration-500",
                index === activeIndex ? "w-5 opacity-90" : "w-1.5 opacity-50",
              )}
            />
          ))}
        </div>
      )}
    </>
  );
}
