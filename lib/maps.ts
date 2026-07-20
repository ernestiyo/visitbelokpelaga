import type { Koordinat } from "@/data/destinasi";

/**
 * URL skema universal Google Maps — buka app di mobile, web di desktop,
 * tanpa perlu API key. https://developers.google.com/maps/documentation/urls/get-started
 */
export function googleMapsDirectionsUrl(koordinat: Koordinat): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${koordinat.lat},${koordinat.lng}`;
}
