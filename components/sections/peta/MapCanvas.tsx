"use client";

import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { Navigation } from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useRef } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { MapContainer, Marker, Popup, TileLayer, useMap } from "react-leaflet";
import type { Lokasi } from "@/data/lokasi";
import type { Dictionary } from "@/dictionaries";
import type { Locale } from "@/lib/i18n";
import { localizedPath } from "@/lib/i18n";
import { googleMapsDirectionsUrl } from "@/lib/maps";
import { cn } from "@/lib/utils";
import { jenisMetaLabel, lokasiIcon, lokasiLabel } from "./lokasiVisual";

export interface MapCanvasProps {
  lokasiList: Lokasi[];
  locale: Locale;
  commonDict: Dictionary["common"];
  selectedId: string | null;
  onSelect: (id: string) => void;
}

function buildDivIcon(lokasi: Lokasi, isActive: boolean) {
  const Icon = lokasiIcon(lokasi);
  const html = renderToStaticMarkup(
    <span
      className={cn(
        "flex h-9 w-9 items-center justify-center rounded-full border-2 shadow-md",
        isActive
          ? "border-gold-600 bg-gold-400 text-dark-900"
          : "border-cream-50 bg-dark-900 text-cream-50",
      )}
    >
      <Icon size={16} strokeWidth={2.5} />
    </span>,
  );

  return L.divIcon({
    html,
    className: "",
    iconSize: [36, 36],
    iconAnchor: [18, 18],
    popupAnchor: [0, -16],
  });
}

// Container di-mount lewat next/dynamic setelah layout awal — pastikan
// Leaflet membaca ulang ukuran final-nya, bukan ukuran sesaat saat mount.
function InvalidateSizeOnMount() {
  const map = useMap();

  useEffect(() => {
    const raf = requestAnimationFrame(() => map.invalidateSize());
    return () => cancelAnimationFrame(raf);
  }, [map]);

  return null;
}

function FlyToSelected({ lokasi }: { lokasi: Lokasi | undefined }) {
  const map = useMap();

  useEffect(() => {
    if (!lokasi) return;
    map.flyTo([lokasi.koordinat.lat, lokasi.koordinat.lng], 15, {
      duration: 0.6,
    });
  }, [lokasi, map]);

  return null;
}

function LokasiMarker({
  lokasi,
  locale,
  commonDict,
  isSelected,
  onSelect,
}: {
  lokasi: Lokasi;
  locale: Locale;
  commonDict: Dictionary["common"];
  isSelected: boolean;
  onSelect: (id: string) => void;
}) {
  const markerRef = useRef<L.Marker>(null);

  useEffect(() => {
    if (isSelected) markerRef.current?.openPopup();
  }, [isSelected]);

  return (
    <Marker
      ref={markerRef}
      position={[lokasi.koordinat.lat, lokasi.koordinat.lng]}
      icon={buildDivIcon(lokasi, isSelected)}
      eventHandlers={{ click: () => onSelect(lokasi.id) }}
    >
      <Popup minWidth={220}>
        <p className="text-caption font-semibold tracking-wide text-gold-600 uppercase">
          {jenisMetaLabel(lokasi.jenis, locale)} · {lokasiLabel(lokasi, locale)}
        </p>
        <p className="mt-1 font-display text-base leading-snug text-dark-900">
          {lokasi.nama}
        </p>
        <p className="mt-1 text-sm leading-relaxed text-cream-500">{lokasi.deskripsi}</p>
        <p className="mt-2 text-xs text-cream-500">{lokasi.jamBuka}</p>

        <div className="mt-3 flex flex-col gap-2">
          <a
            href={googleMapsDirectionsUrl(lokasi.koordinat)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-dark-900 underline decoration-gold-400 decoration-2 underline-offset-4"
          >
            <Navigation size={14} strokeWidth={2.5} aria-hidden="true" />
            {commonDict.ruteKeLokasi}
          </a>
          {lokasi.jenis === "attraction" && (
            <Link
              href={localizedPath(`/destinasi/${lokasi.desa}/${lokasi.slug}`, locale)}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-dark-700"
            >
              {commonDict.lihatDetail}
            </Link>
          )}
        </div>
      </Popup>
    </Marker>
  );
}

export default function MapCanvas({
  lokasiList,
  locale,
  commonDict,
  selectedId,
  onSelect,
}: MapCanvasProps) {
  const bounds = useMemo<[number, number][]>(
    () => lokasiList.map((lokasi) => [lokasi.koordinat.lat, lokasi.koordinat.lng]),
    [lokasiList],
  );
  const selectedLokasi = lokasiList.find((lokasi) => lokasi.id === selectedId);

  return (
    <div className="map-tile-muted h-[60vh] w-full overflow-hidden rounded-[4px] border border-cream-200 lg:h-[75vh]">
      <MapContainer
        bounds={bounds}
        boundsOptions={{ padding: [48, 48] }}
        scrollWheelZoom
        className="h-full w-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <InvalidateSizeOnMount />
        <FlyToSelected lokasi={selectedLokasi} />
        {lokasiList.map((lokasi) => (
          <LokasiMarker
            key={lokasi.id}
            lokasi={lokasi}
            locale={locale}
            commonDict={commonDict}
            isSelected={lokasi.id === selectedId}
            onSelect={onSelect}
          />
        ))}
      </MapContainer>
    </div>
  );
}
