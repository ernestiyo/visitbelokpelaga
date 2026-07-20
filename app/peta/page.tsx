import type { Metadata } from "next";
import { PetaExplorer } from "@/components/sections/peta/PetaExplorer";
import { SectionRule } from "@/components/ui/SectionRule";
import { lokasiList } from "@/data/lokasi";
import { generatePageMetadata } from "@/lib/metadata";

export const metadata: Metadata = generatePageMetadata({
  title: "Peta Kawasan Wisata Pelaga & Belok/Sidan",
  description:
    "Peta interaktif tempat wisata, resto & cafe, serta akomodasi di Desa Pelaga dan Belok/Sidan, Kecamatan Petang, Badung — klik pin untuk detail dan rute langsung dari Google Maps.",
  path: "/peta",
});

export default function PetaPage() {
  return (
    <section className="relative overflow-hidden bg-cream-50 px-5 py-16 md:px-8 lg:px-16 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionRule ornament="divider-horizontal" label="Peta Kawasan" />

        <h1 className="mt-6 font-display text-display text-dark-900">
          Satu Peta, Dua Desa
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-cream-500">
          Semua tempat wisata, resto &amp; cafe, dan tempat menginap di Desa
          Pelaga dan Belok/Sidan dalam satu peta. Klik pin atau daftar di
          samping untuk detail lokasi, lalu buka rute langsung ke Google Maps.
        </p>

        <div className="mt-10">
          <PetaExplorer lokasiList={lokasiList} />
        </div>
      </div>
    </section>
  );
}
