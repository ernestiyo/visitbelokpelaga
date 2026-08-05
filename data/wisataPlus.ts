// Konten /wisata-plus. Sumber: WISATA+ (Wisata Satisfaction Analytics
// Program), Reyson Simbolon — survei kepuasan wisatawan Desa Pelaga lewat
// Google Form, 30 responden, 3-5 Agustus 2026. Skor per aspek pakai skala
// Likert 1-5, diringkas jadi Customer Satisfaction Index (CSI).

export const jumlahResponden = 30;
export const periodeSurvei = "3-5 Agustus 2026";
export const googleFormUrl =
  "https://docs.google.com/forms/d/e/1FAIpQLSdQ624vvPl3fZ_CgalI2jAF2sel6G05RPyKs3GZEWWiE4cDEQ/viewform?usp=sharing&ouid=118382867862042904152";

export const programOverviewParagraf: string[] = [
  "WISATA+ (Wisata Satisfaction Analytics Program) adalah program kerja yang mengukur tingkat kepuasan wisatawan terhadap destinasi wisata di Desa Pelaga lewat kuesioner. Program ini mengumpulkan data pengalaman wisatawan atas berbagai aspek, mulai dari keindahan destinasi, kebersihan, fasilitas, pelayanan UMKM, hingga keramahan masyarakat.",
  "Kepuasan wisatawan adalah salah satu indikator keberhasilan pengelolaan destinasi wisata. Hasil survei memberi gambaran aspek yang sudah memenuhi harapan wisatawan maupun yang masih perlu ditingkatkan. Data yang terkumpul diolah menjadi rekomendasi berbasis data untuk pengurus desa, sekaligus dipublikasikan di sini sebagai bahan evaluasi dan pengembangan pariwisata berkelanjutan.",
];

// --- Hasil Analisis Kepuasan: skor per aspek (Likert 1-5) ---

export interface AspekKepuasan {
  id: string;
  label: string;
  rataRata: number;
  kategori: string;
}

export const aspekKepuasanList: AspekKepuasan[] = [
  { id: "keramahan-masyarakat", label: "Keramahan masyarakat", rataRata: 4.83, kategori: "Sangat Baik" },
  { id: "kepuasan-keseluruhan", label: "Kepuasan keseluruhan", rataRata: 4.67, kategori: "Sangat Baik" },
  { id: "keindahan-destinasi", label: "Keindahan destinasi", rataRata: 4.6, kategori: "Sangat Baik" },
  { id: "pelayanan-umkm", label: "Pelayanan UMKM", rataRata: 4.57, kategori: "Sangat Baik" },
  { id: "kualitas-produk-lokal", label: "Kualitas produk lokal", rataRata: 4.5, kategori: "Sangat Baik" },
  { id: "harga-produk", label: "Kesesuaian harga produk", rataRata: 4.47, kategori: "Sangat Baik" },
  { id: "kebersihan", label: "Kebersihan kawasan wisata", rataRata: 4.33, kategori: "Baik" },
  { id: "kemudahan-akses", label: "Kemudahan akses", rataRata: 4.07, kategori: "Baik" },
  { id: "fasilitas-umum", label: "Fasilitas umum", rataRata: 3.97, kategori: "Baik" },
  { id: "papan-informasi", label: "Papan petunjuk/informasi", rataRata: 3.9, kategori: "Baik" },
  { id: "tempat-sampah", label: "Ketersediaan tempat sampah", rataRata: 3.73, kategori: "Cukup Baik" },
];

// --- Customer Satisfaction Index ---

export const csiRataRata = 4.42;
export const csiPercent = 88.4;
export const csiKategori = "Sangat Baik / Sangat Puas";

export const csiCatatanInterval: string =
  "Interval skor dimulai dari 1,00, bukan 0,00, karena responden minimal mengisi skor 1 saat mengisi form (tidak bisa 0). Rentang tiap kelas dihitung dari (batas atas − batas bawah) ÷ jumlah kelas: (5 − 1) ÷ 5 = 0,8 per kelas.";

export interface RentangKategori {
  rentang: string;
  kategori: string;
}

export const skorKategoriRanges: RentangKategori[] = [
  { rentang: "1,00 – 1,80", kategori: "Sangat Tidak Baik / Sangat Tidak Puas" },
  { rentang: "1,81 – 2,60", kategori: "Tidak Baik / Tidak Puas" },
  { rentang: "2,61 – 3,40", kategori: "Cukup" },
  { rentang: "3,41 – 4,20", kategori: "Baik / Puas" },
  { rentang: "4,21 – 5,00", kategori: "Sangat Baik / Sangat Puas" },
];

export const csiKategoriRanges: RentangKategori[] = [
  { rentang: "81% – 100%", kategori: "Sangat Puas" },
  { rentang: "66% – 80%", kategori: "Puas" },
  { rentang: "51% – 65%", kategori: "Cukup Puas" },
  { rentang: "35% – 50%", kategori: "Kurang Puas" },
  { rentang: "0% – 34%", kategori: "Tidak Puas" },
];

// --- Yang paling disukai & yang perlu ditingkatkan ---

export interface AspekNarasi {
  id: string;
  judul: string;
  deskripsi: string;
}

export const aspekDisukaiList: AspekNarasi[] = [
  {
    id: "lingkungan-suasana",
    judul: "Lingkungan dan Suasana",
    deskripsi:
      "Wisatawan sangat menghargai udara yang sejuk dan dingin serta suasana desa yang tidak terlalu ramai.",
  },
  {
    id: "keramahan-penduduk",
    judul: "Keramahan Penduduk",
    deskripsi: "Sikap masyarakat lokal yang ramah menjadi salah satu aspek yang paling disukai oleh pengunjung.",
  },
  {
    id: "keindahan-alam",
    judul: "Keindahan Alam dan Destinasi Wisata",
    deskripsi:
      "Pengunjung menikmati keindahan alam secara umum, termasuk objek wisata spesifik seperti Air Terjun Penikit, Air Terjun Nungnung, dan Bendungan Sidan.",
  },
  {
    id: "kuliner-fasilitas",
    judul: "Kuliner dan Fasilitas",
    deskripsi: "Wisatawan mengapresiasi kuliner khas lokal serta ketersediaan fasilitas pendukung di area tersebut.",
  },
];

export const aspekDitingkatkanList: AspekNarasi[] = [
  {
    id: "infrastruktur-penerangan",
    judul: "Infrastruktur dan Penerangan",
    deskripsi:
      "Perlu dilakukan peningkatan sarana penerangan jalan umum, perbaikan akses jalan menuju lokasi wisata, serta penambahan reflektor atau pembatas jalan demi keamanan pengunjung.",
  },
  {
    id: "kebersihan-fasilitas-umum",
    judul: "Kebersihan dan Fasilitas Umum",
    deskripsi:
      "Perlu pengadaan dan penambahan tempat sampah di area wisata serta peningkatan standar kebersihan lingkungan secara keseluruhan.",
  },
  {
    id: "informasi-petunjuk-arah",
    judul: "Informasi dan Petunjuk Arah",
    deskripsi:
      "Diperlukan penyediaan papan informasi wisata yang lebih informatif dan penambahan petunjuk arah yang lebih jelas untuk mempermudah aksesibilitas wisatawan.",
  },
  {
    id: "pengembangan-potensi-wisata",
    judul: "Pengembangan Potensi Wisata",
    deskripsi:
      "Perlu dilakukan penyesuaian harga terhadap fasilitas yang ada, serta pengembangan usaha pendukung seperti tempat makan yang mengoptimalkan pemandangan alam sekitar.",
  },
];

export const insightParagraph: string =
  "Berdasarkan survei kepuasan terhadap 30 wisatawan, Desa Pelaga memperoleh Customer Satisfaction Index sebesar 88,4%, kategori Sangat Puas. Wisatawan memberikan apresiasi tinggi terhadap keramahan masyarakat, keindahan alam, pelayanan UMKM, serta kualitas produk lokal. Beberapa aspek yang masih perlu ditingkatkan adalah penyediaan tempat sampah, fasilitas umum, dan papan informasi agar pengalaman wisata menjadi lebih nyaman.";
