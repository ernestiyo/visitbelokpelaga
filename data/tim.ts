// Sumber: "Data Peserta KKN-PPM UGM Periode II Tahun 2026" (roster resmi unit).
// Urutan array mengikuti roster asli. Halaman /tentang menampilkan kontributor
// website berdasarkan `prioritasWebsite` (bukan urutan array ini), lalu
// menampilkan sisanya sebagai tim pendukung.

export interface AnggotaTim {
  nama: string;
  prodi: string;
  fakultas: string;
  /** Cerita singkat kontribusi ke website ini, ditulis personal (bukan label proker/konsultan) */
  kontribusiWebsite?: string;
  /** Urutan tampil di antara kontributor website, angka lebih kecil tampil lebih dulu */
  prioritasWebsite?: number;
}

export const timList: AnggotaTim[] = [
  {
    nama: "Dahayu Sasmita Dharma",
    prodi: "Antropologi Budaya",
    fakultas: "Ilmu Budaya",
    kontribusiWebsite:
      "Menulis etnografi dan folklor desa lewat PARIWISASTRA serta riset penyakit tanaman jeruk, sambil mengarahkan konten dan desain situs ini secara keseluruhan.",
    prioritasWebsite: 2,
  },
  {
    nama: "Khansa Fauziyah Amany",
    prodi: "Sastra Arab",
    fakultas: "Ilmu Budaya",
    kontribusiWebsite:
      "Menulis Cerita Rasa, dokumentasi budaya gastronomi Belok/Sidan dan Pelaga yang jadi dasar halaman Gastronomi di situs ini.",
    prioritasWebsite: 3,
  },
  {
    nama: "Na'ilah Fauzstina Utari",
    prodi: "Teknik Biomedis",
    fakultas: "Teknik",
  },
  {
    nama: "Rasy Pangestu Ramadhan",
    prodi: "Pembangunan Wilayah",
    fakultas: "Geografi",
  },
  {
    nama: "Mauriz Sani Alexanda Jingga Nirwana",
    prodi: "Ekonomi Pertanian dan Agrobisnis",
    fakultas: "Pertanian",
  },
  {
    nama: "Ravelina Adia",
    prodi: "Bisnis Perjalanan Pariwisata",
    fakultas: "Vokasi",
    kontribusiWebsite:
      "Menyusun Guidebook Pola Perjalanan Wisata dan Calendar of Event, lalu jadi konsultan utama situs ini untuk konten dan typography, karena pariwisata MEMANG bidang ilmunya.",
    prioritasWebsite: 1,
  },
  {
    nama: "Salsabilla Putri Kharismatik",
    prodi: "Farmasi",
    fakultas: "Farmasi",
  },
  {
    nama: "Eka Vito Faturrahman",
    prodi: "Kehutanan",
    fakultas: "Kehutanan",
  },
  {
    nama: "Aulia Putriana Dewi",
    prodi: "Pengembangan Produk Agroindustri",
    fakultas: "Vokasi",
  },
  {
    nama: "Mazaya Syahida Yudhianto",
    prodi: "Bahasa dan Sastra Indonesia",
    fakultas: "Ilmu Budaya",
    kontribusiWebsite:
      "Menginventarisasi tradisi dan sastra lisan Belok/Sidan, serta merekam kehidupan desa lewat video dokumenter Sidan-Scrolling.",
    prioritasWebsite: 4,
  },
  {
    nama: "Reyson Simbolon",
    prodi: "Teknik Industri",
    fakultas: "Teknik",
    kontribusiWebsite:
      "Membangun WISATA+, program analisis kepuasan wisatawan untuk kawasan ini.",
    prioritasWebsite: 7,
  },
  {
    nama: "Merlina Dwi Wahyuni",
    prodi: "Ilmu Keperawatan",
    fakultas: "Kedokteran, Kesehatan Masyarakat dan Keperawatan",
  },
  {
    nama: "Nurul Shafira Nissa",
    prodi: "Farmasi",
    fakultas: "Farmasi",
  },
  {
    nama: "Dehya Bisma Rifani",
    prodi: "Antropologi Budaya",
    fakultas: "Ilmu Budaya",
    kontribusiWebsite:
      "Mewawancarai warga untuk Suwara Desa dan merekam etnografi visual budaya lokal lewat For Your Pelaga.",
    prioritasWebsite: 6,
  },
  {
    nama: "Patricia Pramesti Putri Sindarta",
    prodi: "Higiene Gigi",
    fakultas: "Kedokteran Gigi",
  },
  {
    nama: "Beryl Nur Hernanto",
    prodi: "Manajemen",
    fakultas: "Ekonomika dan Bisnis",
  },
  {
    nama: "Shima Kerenza Majid",
    prodi: "Manajemen Kebijakan Publik",
    fakultas: "Ilmu Sosial dan Ilmu Politik",
  },
  {
    nama: "Muhammad Rosyid Sulaiman",
    prodi: "Teknik Pengelolaan dan Perawatan Alat Berat",
    fakultas: "Vokasi",
  },
  {
    nama: "Komang Gede Guna Pujastaman",
    prodi: "Teknik Biomedis",
    fakultas: "Teknik",
  },
  {
    nama: "Nabila Yuliana Agustino Putri",
    prodi: "Ilmu dan Industri Peternakan",
    fakultas: "Peternakan",
  },
  {
    nama: "Pascalina Laras Tresno Riswari",
    prodi: "Kedokteran Hewan",
    fakultas: "Kedokteran Hewan",
  },
  {
    nama: "Made Gede Primus Marcellino Kusuma Sanjaya",
    prodi: "Manajemen dan Penilaian Properti",
    fakultas: "Vokasi",
  },
  {
    nama: "Camelia Azzahra",
    prodi: "Perencanaan Wilayah dan Kota",
    fakultas: "Teknik",
  },
  {
    nama: "M Arifin Ilham",
    prodi: "Teknik Mesin",
    fakultas: "Teknik",
  },
  {
    nama: "Agnesia Elovani",
    prodi: "Biologi",
    fakultas: "Biologi",
  },
  {
    nama: "Kirsten Jesslyne",
    prodi: "Elektronika dan Instrumentasi",
    fakultas: "Ilmu Matematika dan Pengetahuan Alam",
  },
  {
    nama: "Agathon Arya Nugraha",
    prodi: "Manajemen dan Penilaian Properti",
    fakultas: "Vokasi",
  },
  {
    nama: "Bamma Agasta Fazli Fayazzaim",
    prodi: "Kehutanan",
    fakultas: "Kehutanan",
    kontribusiWebsite:
      'Membuat Panduan Visual "Kebun Sehat" untuk edukasi pertanian warga.',
    prioritasWebsite: 8,
  },
  {
    nama: "Rorenchia Verdenne Rahadhian",
    prodi: "Teknik Sipil",
    fakultas: "Teknik",
  },
  {
    nama: "Muhammad Ernestiyo Guevara",
    prodi: "Teknologi Rekayasa Perangkat Lunak",
    fakultas: "Vokasi",
    kontribusiWebsite:
      "Buat Web.",
    prioritasWebsite: 5,
  },
];
