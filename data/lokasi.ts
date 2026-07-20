import type { DesaSlug, KategoriDestinasi, Koordinat } from "./destinasi";
import { destinasiList } from "./destinasi";

export type JenisLokasi = "attraction" | "amenities" | "accommodation";
export type SubJenisAmenities = "resto" | "cafe";
export type SubJenisAccommodation = "hotel" | "homestay" | "villa";

interface LokasiBase {
  id: string;
  slug: string;
  desa: DesaSlug;
  nama: string;
  deskripsi: string;
  koordinat: Koordinat;
  jamBuka: string;
}

export interface AttractionLokasi extends LokasiBase {
  jenis: "attraction";
  kategori: KategoriDestinasi;
  hargaTiket: number | null;
}

export interface AmenitiesLokasi extends LokasiBase {
  jenis: "amenities";
  subJenis: SubJenisAmenities;
  rentangHarga: string;
}

export interface AccommodationLokasi extends LokasiBase {
  jenis: "accommodation";
  subJenis: SubJenisAccommodation;
  hargaMulaiPerMalam: number;
}

export type Lokasi = AttractionLokasi | AmenitiesLokasi | AccommodationLokasi;

// Attraction dipetakan langsung dari data/destinasi.ts (sumber tunggal untuk
// tempat wisata) — lihat catatan dummy di file tsb.
const attractionLokasi: AttractionLokasi[] = destinasiList.map((destinasi) => ({
  jenis: "attraction",
  id: destinasi.id,
  slug: destinasi.slug,
  desa: destinasi.desa,
  nama: destinasi.nama,
  deskripsi: destinasi.deskripsi,
  koordinat: destinasi.koordinat,
  jamBuka: destinasi.jamBuka,
  kategori: destinasi.kategori,
  hargaTiket: destinasi.hargaTiket,
}));

// DATA DUMMY — resto/cafe/akomodasi di bawah ini belum diverifikasi ke
// lapangan (nama, koordinat, dan harga hanya untuk kebutuhan skeleton
// halaman /peta). Wajib diganti dengan data Pokdarwis/lapangan sebelum rilis.
const amenitiesLokasi: AmenitiesLokasi[] = [
  {
    jenis: "amenities",
    id: "amenities-pelaga-01",
    slug: "warung-kopi-pelaga-highland",
    desa: "pelaga",
    nama: "Warung Kopi Pelaga Highland",
    deskripsi:
      "Kedai kopi sederhana dengan biji kopi hasil petani lokal dan pemandangan lembah Pelaga.",
    koordinat: { lat: -8.278, lng: 115.194 },
    jamBuka: "08.00 - 20.00 WITA",
    subJenis: "cafe",
    rentangHarga: "Rp15.000 - Rp45.000",
  },
  {
    jenis: "amenities",
    id: "amenities-pelaga-02",
    slug: "rm-bukit-sari-pelaga",
    desa: "pelaga",
    nama: "RM Bukit Sari Pelaga",
    deskripsi:
      "Rumah makan keluarga dengan menu masakan Bali dan Indonesia, dekat area Bali Jhon Swing.",
    koordinat: { lat: -8.283, lng: 115.199 },
    jamBuka: "09.00 - 21.00 WITA",
    subJenis: "resto",
    rentangHarga: "Rp25.000 - Rp75.000",
  },
  {
    jenis: "amenities",
    id: "amenities-belok-sidan-01",
    slug: "cafe-gumitir-view",
    desa: "belok-sidan",
    nama: "Cafe Gumitir View",
    deskripsi:
      "Kafe dengan teras menghadap ladang bunga gumitir, cocok untuk istirahat sambil menikmati udara sejuk 1.500 mdpl.",
    koordinat: { lat: -8.219, lng: 115.191 },
    jamBuka: "08.00 - 18.00 WITA",
    subJenis: "cafe",
    rentangHarga: "Rp20.000 - Rp55.000",
  },
  {
    jenis: "amenities",
    id: "amenities-belok-sidan-02",
    slug: "warung-petang-highland",
    desa: "belok-sidan",
    nama: "Warung Petang Highland",
    deskripsi:
      "Warung sederhana milik warga dengan menu hangat khas dataran tinggi, dekat jalur trekking hutan.",
    koordinat: { lat: -8.213, lng: 115.196 },
    jamBuka: "07.00 - 19.00 WITA",
    subJenis: "resto",
    rentangHarga: "Rp15.000 - Rp40.000",
  },
];

const accommodationLokasi: AccommodationLokasi[] = [
  {
    jenis: "accommodation",
    id: "accommodation-pelaga-01",
    slug: "pelaga-hillside-homestay",
    desa: "pelaga",
    nama: "Pelaga Hillside Homestay",
    deskripsi:
      "Homestay milik warga dengan kamar sederhana dan pemandangan perkebunan kopi Pelaga.",
    koordinat: { lat: -8.276, lng: 115.197 },
    jamBuka: "Check-in 24 jam",
    subJenis: "homestay",
    hargaMulaiPerMalam: 250000,
  },
  {
    jenis: "accommodation",
    id: "accommodation-pelaga-02",
    slug: "villa-kebun-kopi-pelaga",
    desa: "pelaga",
    nama: "Villa Kebun Kopi Pelaga",
    deskripsi:
      "Villa privat di tengah kebun kopi dengan fasilitas lebih lengkap untuk menginap lebih lama.",
    koordinat: { lat: -8.281, lng: 115.201 },
    jamBuka: "Check-in 14.00 WITA",
    subJenis: "villa",
    hargaMulaiPerMalam: 650000,
  },
  {
    jenis: "accommodation",
    id: "accommodation-belok-sidan-01",
    slug: "sidan-highland-homestay",
    desa: "belok-sidan",
    nama: "Sidan Highland Homestay",
    deskripsi:
      "Homestay keluarga di dekat ladang bunga gumitir, cocok untuk wisatawan yang ingin melihat matahari terbit.",
    koordinat: { lat: -8.216, lng: 115.193 },
    jamBuka: "Check-in 24 jam",
    subJenis: "homestay",
    hargaMulaiPerMalam: 275000,
  },
  {
    jenis: "accommodation",
    id: "accommodation-belok-sidan-02",
    slug: "gumitir-hill-hotel",
    desa: "belok-sidan",
    nama: "Gumitir Hill Hotel",
    deskripsi:
      "Hotel kecil dengan kamar bertingkat menghadap pegunungan, fasilitas paling lengkap di kawasan Belok/Sidan.",
    koordinat: { lat: -8.222, lng: 115.189 },
    jamBuka: "Check-in 14.00 WITA",
    subJenis: "hotel",
    hargaMulaiPerMalam: 450000,
  },
];

export const lokasiList: Lokasi[] = [
  ...attractionLokasi,
  ...amenitiesLokasi,
  ...accommodationLokasi,
];
