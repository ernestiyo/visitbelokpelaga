import type { DesaSlug } from "./destinasi";

export interface Ketinggian {
  minMdpl: number;
  maxMdpl: number;
}

export interface Desa {
  slug: DesaSlug;
  nama: string;
  deskripsi: string;
  ketinggian: Ketinggian;
  jarakDariDenpasarKm: number;
  jarakDariUbudKm: number;
  komoditasUnggulan: string[];
  jumlahPenduduk: number | null;
}

// jumlahPenduduk: data resmi 2025 belum tersedia di sumber yang bisa
// diverifikasi untuk KKN ini — isi null sampai dikonfirmasi ke Kantor Desa
// atau BPS Kabupaten Badung, jangan diisi angka perkiraan.
export const desaList: Desa[] = [
  {
    slug: "pelaga",
    nama: "Desa Pelaga",
    deskripsi:
      "Desa wisata di Kecamatan Petang, Kabupaten Badung, yang berada di dataran tinggi 700-800 mdpl dengan udara sejuk, perkebunan asparagus dan kopi, serta gerbang menuju kawasan Belok/Sidan.",
    ketinggian: { minMdpl: 700, maxMdpl: 800 },
    jarakDariDenpasarKm: 45,
    jarakDariUbudKm: 27,
    komoditasUnggulan: ["Asparagus", "Kopi", "Jeruk", "Alpukat"],
    jumlahPenduduk: null,
  },
  {
    slug: "belok-sidan",
    nama: "Desa Belok/Sidan",
    deskripsi:
      "Desa wisata di ketinggian 1.500 mdpl di utara Pelaga, diakses melalui Jembatan Tukad Bangkung, dikenal dengan ladang bunga gumitir dan udara pegunungan yang lebih sejuk.",
    ketinggian: { minMdpl: 1500, maxMdpl: 1500 },
    jarakDariDenpasarKm: 53,
    jarakDariUbudKm: 33,
    komoditasUnggulan: ["Jeruk", "Kopi", "Sayuran", "Bunga Gumitir"],
    jumlahPenduduk: null,
  },
];
