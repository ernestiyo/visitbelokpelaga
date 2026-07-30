"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

export interface ImageWithLoaderProps extends ImageProps {
  /** Warna skeleton — "light" untuk kanvas cream (default), "dark" untuk
   * section dark-900 full-bleed (mis. Hero). */
  tone?: "light" | "dark";
}

/** Pembungkus next/image dengan skeleton shimmer + fade-in saat foto selesai
 * dimuat, supaya gambar tidak "pop-in" tiba-tiba begitu fetch selesai.
 * Butuh ancestor `position: relative` dari caller (sama seperti `fill` biasa). */
export function ImageWithLoader({
  tone = "light",
  alt,
  onLoad,
  ...imageProps
}: ImageWithLoaderProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      <div
        aria-hidden="true"
        className={cn(
          "img-skeleton absolute inset-0 transition-opacity duration-500",
          tone === "dark" ? "img-skeleton-dark" : "img-skeleton-light",
          loaded ? "opacity-0" : "opacity-100",
        )}
      />
      <div
        className={cn(
          "transition-opacity duration-700 ease-out",
          loaded ? "opacity-100" : "opacity-0",
        )}
      >
        <Image
          {...imageProps}
          alt={alt}
          onLoad={(event) => {
            setLoaded(true);
            onLoad?.(event);
          }}
        />
      </div>
    </>
  );
}
