import type { DesaSlug } from "./destinasi";

// Semua konten berikut bersumber dari guidebook wisata kolaborator KKN
// ("Jelajah Belok/Sidan & Pelaga") bagian Aksesibilitas, Tips & Trik,
// Aktivitas, dan Pola Perjalanan. Bagian guidebook lain (Sejarah, Atraksi
// Wisata, Amenitas, Akomodasi, Fasilitas Penunjang, Catatan Penyusun) sudah
// punya rumah masing-masing di /desa, /destinasi, /gastronomi, /peta, dan
// /tentang — sengaja tidak diduplikasi di sini.

export type IkonAkses = "pesawat" | "bus" | "mobil";

export interface AksesOpsi {
  id: string;
  asal: string;
  durasi: string;
  ikon: IkonAkses;
  rekomendasiTransportasi: string;
}

export const aksesibilitasList: AksesOpsi[] = [
  {
    id: "akses-bandara",
    asal: "Bandara I Gusti Ngurah Rai",
    durasi: "2 - 2,5 jam",
    ikon: "pesawat",
    rekomendasiTransportasi: "Taksi bandara, kendaraan sewa, atau transportasi daring",
  },
  {
    id: "akses-terminal",
    asal: "Terminal Ubung, Denpasar",
    durasi: "1,5 - 2 jam",
    ikon: "bus",
    rekomendasiTransportasi:
      "Bus/angkutan umum menuju Terminal Petang, dilanjutkan ojek atau kendaraan sewa",
  },
  {
    id: "akses-pelabuhan",
    asal: "Pelabuhan Benoa",
    durasi: "2 - 2,5 jam",
    ikon: "mobil",
    rekomendasiTransportasi: "Taksi, kendaraan sewa, atau transportasi daring",
  },
];

export interface TipsPraktis {
  id: string;
  judul: string;
  deskripsi: string;
}

export const tipsPraktisList: TipsPraktis[] = [
  {
    id: "tips-pakaian",
    judul: "Siapkan pakaian hangat",
    deskripsi:
      "Kawasan Belok/Sidan berada di ketinggian sekitar ±1.500 mdpl, sehingga suhu udara cenderung cukup dingin, terutama pada pagi dan malam hari.",
  },
  {
    id: "tips-kendaraan",
    judul: "Pastikan kendaraan dalam kondisi prima",
    deskripsi:
      "Beberapa jalur menuju destinasi memiliki karakter jalan yang berkelok dan menanjak. Berkendaralah dengan hati-hati, terutama saat hujan atau kabut turun.",
  },
  {
    id: "tips-izin-foto",
    judul: "Minta izin sebelum berfoto di lahan warga",
    deskripsi:
      "Kebun dan ladang merupakan bagian dari kehidupan serta mata pencaharian masyarakat. Jangan lupa meminta izin pemilik lahan sebelum masuk atau mengambil foto.",
  },
  {
    id: "tips-waktu-kunjungan",
    judul: "Datang di waktu yang tepat",
    deskripsi:
      "Ingin melihat marigold bermekaran? Cek terlebih dahulu informasi musim mekar kepada pengelola desa wisata atau pihak terkait sebelum berkunjung.",
  },
  {
    id: "tips-alas-kaki",
    judul: "Gunakan alas kaki yang nyaman",
    deskripsi:
      "Beberapa destinasi, terutama air terjun, memerlukan trekking dan menuruni banyak anak tangga. Pastikan menggunakan alas kaki yang nyaman dan tidak licin.",
  },
  {
    id: "tips-kawasan-suci",
    judul: "Jaga sikap di kawasan suci",
    deskripsi:
      "Saat mengunjungi Pura Puncak Mangu atau tempat suci lainnya, kenakan pakaian yang sopan dan ikuti aturan yang berlaku demi menjaga kesucian dan ketenangan tempat tersebut.",
  },
];

export type PanduanTujuan =
  | { tipe: "destinasi"; desa: DesaSlug; slug: string }
  | { tipe: "lokasi"; slug: string }
  | { tipe: "info" };

export interface AktivitasPoin {
  label: string;
  deskripsi: string;
  durasi?: string;
}

export interface AktivitasLintasDesa {
  id: string;
  slug: string;
  judul: string;
  ringkasan: string;
  poin: AktivitasPoin[];
  tips: string[];
  tujuanTerkait: PanduanTujuan[];
}

export const aktivitasList: AktivitasLintasDesa[] = [
  {
    id: "aktivitas-trekking",
    slug: "trekking",
    judul: "Trekking",
    ringkasan:
      "Kawasan Pelaga dan Belok/Sidan menawarkan jalur trekking dengan berbagai level kesulitan, cocok untuk pemula hingga yang berpengalaman.",
    poin: [
      {
        label: "Jalur pedesaan & perkebunan",
        durasi: "±1-2 jam",
        deskripsi:
          "Menyusuri jalan desa dan kebun kopi, jeruk, serta asparagus, medan paling ringan dari tiga jalur ini.",
      },
      {
        label: "Air Terjun Nungnung & Tukad Bangkung",
        durasi: "±1,5-2 jam pulang-pergi",
        deskripsi:
          "Menuruni ratusan anak tangga menuju air terjun, cocok untuk yang punya stamina cukup.",
      },
      {
        label: "Puncak Gunung Catur & Pura Puncak Mangu",
        durasi: "±4-5 jam pulang-pergi",
        deskripsi:
          "Pendakian melintasi hutan hujan tropis menuju pura tertinggi di Bali (±2.096 mdpl), untuk yang sudah berpengalaman.",
      },
    ],
    tips: [
      "Bawa air minum yang cukup",
      "Gunakan sepatu trekking",
      "Mulai perjalanan di pagi hari (sebelum pukul 09.00) untuk menghindari kabut yang biasanya turun siang hari",
    ],
    tujuanTerkait: [
      { tipe: "destinasi", desa: "pelaga", slug: "air-terjun-nungnung" },
      { tipe: "destinasi", desa: "pelaga", slug: "air-terjun-tukad-bangkung" },
      { tipe: "destinasi", desa: "pelaga", slug: "pura-puncak-mangu" },
    ],
  },
  {
    id: "aktivitas-bersepeda",
    slug: "bersepeda",
    judul: "Bersepeda",
    ringkasan:
      "Nikmati suasana pedesaan dengan bersepeda menyusuri jalan yang berkelok, ditemani pemandangan perbukitan, kebun, dan sawah terasering.",
    poin: [
      {
        label: "Waktu terbaik",
        deskripsi:
          "Pagi hari sekitar pukul 06.00-09.00, ketika udara masih sejuk dan lalu lintas belum terlalu ramai.",
      },
      {
        label: "Penyewaan sepeda",
        deskripsi:
          "Beberapa penginapan, seperti Plaga Eco Village dan Plaga Eco Park, menyediakan jalur serta layanan penyewaan sepeda bagi tamu.",
      },
    ],
    tips: [
      "Medan berbukit dengan tanjakan cukup curam di beberapa titik, siapkan stamina yang cukup",
      "Jika ingin bersepeda santai, pilih rute dengan jalur yang landai",
    ],
    tujuanTerkait: [
      { tipe: "destinasi", desa: "pelaga", slug: "jembatan-tukad-bangkung" },
      { tipe: "lokasi", slug: "plaga-eco-village" },
    ],
  },
  {
    id: "aktivitas-agrowisata",
    slug: "agrowisata",
    judul: "Agrowisata",
    ringkasan:
      "Pelaga dan Belok/Sidan menjadi salah satu sentra pertanian dataran tinggi di Kabupaten Badung, dengan hamparan kebun kopi, jeruk, asparagus, dan marigold di hampir setiap sudut desa.",
    poin: [
      {
        label: "Jalan kaki atau bersepeda menyusuri kebun",
        deskripsi:
          "Menikmati pemandangan kebun kopi, jeruk, dan asparagus, sesekali berbincang dengan petani yang sedang bekerja.",
      },
      {
        label: "Ngopi & belajar proses kopi",
        deskripsi:
          "Tur kebun dan roasting di Bali Beans Plantation dan Kiadan Coffee Farm, dari kebun sampai tersaji di cangkir.",
      },
      {
        label: "Berburu momen marigold",
        deskripsi:
          "Waktu terbaik pukul 07.00-09.00 atau 15.00-17.00, saat cahaya matahari lembut untuk mengabadikan hamparan bunga jingga.",
      },
    ],
    tips: [],
    tujuanTerkait: [
      { tipe: "destinasi", desa: "pelaga", slug: "green-asparagus-ayulestari" },
      { tipe: "destinasi", desa: "belok-sidan", slug: "marigold-garden" },
      { tipe: "destinasi", desa: "belok-sidan", slug: "bali-beans-plantation" },
      { tipe: "lokasi", slug: "kiadan-coffee-farm-bali" },
    ],
  },
  {
    id: "aktivitas-wisata-spiritual",
    slug: "wisata-spiritual",
    judul: "Wisata Spiritual",
    ringkasan:
      "Pura Puncak Mangu jadi tujuan utama wisata spiritual di kawasan ini. Berada di puncak Gunung Catur, pura ini termasuk jajaran Pura Kahyangan Jagat yang disucikan umat Hindu Bali, sekaligus menyimpan jejak sejarah dari masa Megalitikum berupa lingga batu kuno.",
    poin: [],
    tips: [
      "Wisatawan non-Hindu yang ingin berkunjung tetap wajib mengenakan kain/selendang sesuai etika berpakaian ke area pura",
    ],
    tujuanTerkait: [{ tipe: "destinasi", desa: "pelaga", slug: "pura-puncak-mangu" }],
  },
];

export interface ItineraryStop {
  waktu: string;
  judul: string;
  tujuan: PanduanTujuan;
}

export interface ItineraryBlok {
  label: string;
  stops: ItineraryStop[];
}

export interface Itinerary {
  id: string;
  slug: string;
  judul: string;
  subjudul: string;
  durasiLabel: string;
  blok: ItineraryBlok[];
}

export const itineraryList: Itinerary[] = [
  {
    id: "itinerary-2d1n",
    slug: "2-hari-1-malam",
    judul: "2 Hari 1 Malam",
    subjudul: "NEWA Tourism: Nature, Education, Wellness, Adventure",
    durasiLabel: "2 Hari 1 Malam",
    blok: [
      {
        label: "Hari 1",
        stops: [
          { waktu: "08.00", judul: "Berangkat dari Denpasar/Ubud", tujuan: { tipe: "info" } },
          {
            waktu: "10.00",
            judul: "Trekking Air Terjun Tukad Bangkung",
            tujuan: { tipe: "destinasi", desa: "pelaga", slug: "air-terjun-tukad-bangkung" },
          },
          {
            waktu: "12.00",
            judul: "Menikmati makanan lokal di Warung Bu Ketut Ani",
            tujuan: { tipe: "lokasi", slug: "warung-bu-ketut-ani" },
          },
          {
            waktu: "13.00",
            judul: "Cafe hopping di Bali Beans Plantation",
            tujuan: { tipe: "lokasi", slug: "bali-beans-plantation" },
          },
          {
            waktu: "15.30",
            judul: "Check-in Bagus Agro Pelaga Resort",
            tujuan: { tipe: "lokasi", slug: "bagus-agro-pelaga-resort" },
          },
          {
            waktu: "17.00",
            judul: "Spa di Bagus Agro Pelaga Resort",
            tujuan: { tipe: "lokasi", slug: "bagus-agro-pelaga-resort" },
          },
        ],
      },
      {
        label: "Hari 2",
        stops: [
          {
            waktu: "06.00",
            judul: "Trekking menuju Pura Puncak Mangu",
            tujuan: { tipe: "destinasi", desa: "pelaga", slug: "pura-puncak-mangu" },
          },
          {
            waktu: "11.00",
            judul: "Menikmati makanan lokal di Pondok Gurami Asparagus Pelaga",
            tujuan: { tipe: "lokasi", slug: "pondok-gurami-asparagus-pelaga" },
          },
          {
            waktu: "12.00",
            judul: "Cafe hopping di Kiadan Coffee Farm Bali",
            tujuan: { tipe: "lokasi", slug: "kiadan-coffee-farm-bali" },
          },
        ],
      },
    ],
  },
  {
    id: "itinerary-half-day",
    slug: "half-day",
    judul: "Half Day",
    subjudul: "NEWA Tourism: Nature, Education, Wellness, Adventure",
    durasiLabel: "Setengah Hari",
    blok: [
      {
        label: "Pagi - Siang",
        stops: [
          {
            waktu: "08.00",
            judul: "Menyusuri Air Terjun Nungnung",
            tujuan: { tipe: "destinasi", desa: "pelaga", slug: "air-terjun-nungnung" },
          },
          {
            waktu: "10.00",
            judul: "Ngopi santai di Bali Jhon Swing",
            tujuan: { tipe: "lokasi", slug: "bali-jhon-swing" },
          },
          {
            waktu: "12.00",
            judul: "Mencicipi makanan lokal di Waroeng Plaga Taste",
            tujuan: { tipe: "lokasi", slug: "waroeng-plaga-taste" },
          },
        ],
      },
      {
        label: "Siang - Sore",
        stops: [
          {
            waktu: "15.30",
            judul: "Jalan santai menyusuri Kebun Marigold",
            tujuan: { tipe: "destinasi", desa: "belok-sidan", slug: "marigold-garden" },
          },
          {
            waktu: "16.30",
            judul: "Menikmati kopi sore di Orane Cafe",
            tujuan: { tipe: "lokasi", slug: "orane-cafe" },
          },
          {
            waktu: "18.00",
            judul: "Mencicipi makanan lokal di Warung Makan Dwi Lestari",
            tujuan: { tipe: "lokasi", slug: "warung-makan-dwi-lestari" },
          },
        ],
      },
    ],
  },
  {
    id: "itinerary-rute-sepeda",
    slug: "rute-sepeda",
    judul: "Rute Sepeda Pagi",
    subjudul: "Dari Plaga Eco Village menyusuri Jembatan Tukad Bangkung",
    durasiLabel: "±2,5 jam",
    blok: [
      {
        label: "Rute Sepeda",
        stops: [
          {
            waktu: "06.00",
            judul: "Mulai dari Plaga Eco Village",
            tujuan: { tipe: "lokasi", slug: "plaga-eco-village" },
          },
          {
            waktu: "06.30",
            judul: "Jembatan Tukad Bangkung",
            tujuan: { tipe: "destinasi", desa: "pelaga", slug: "jembatan-tukad-bangkung" },
          },
          {
            waktu: "07.00",
            judul: "Istirahat di Warung Alam Bali 18",
            tujuan: { tipe: "lokasi", slug: "warung-alam-bali-18" },
          },
          {
            waktu: "08.30",
            judul: "Ngopi di Kopi D'Malu",
            tujuan: { tipe: "lokasi", slug: "kopi-dmalu" },
          },
        ],
      },
    ],
  },
];

export interface BarangBawaanKategori {
  kategori: string;
  item: string[];
}

export const barangBawaanList: BarangBawaanKategori[] = [
  {
    kategori: "Pakaian",
    item: [
      "Jaket atau sweater hangat, karena Belok/Sidan berada di ±1.500 mdpl dan cukup dingin pagi/malam hari",
      "Kain atau selendang sopan untuk masuk area pura",
      "Baju ganti jika berencana basah-basahan di kolam air terjun",
    ],
  },
  {
    kategori: "Perlengkapan Trekking",
    item: [
      "Sepatu atau sandal gunung anti-selip",
      "Botol air minum yang cukup",
      "Power bank untuk dokumentasi sepanjang hari",
    ],
  },
  {
    kategori: "Lain-lain",
    item: [
      "Uang tunai secukupnya, karena belum semua warung dan kafe menerima QRIS",
      "Kamera atau ponsel dengan baterai penuh untuk momen di kebun bunga dan air terjun",
    ],
  },
];

export const konektivitasParagraf: string[] = [
  "Operator seluler utama seperti Telkomsel, Tri, dan XL Axiata sudah menjangkau sebagian besar wilayah Pelaga dan Belok/Sidan, mendukung kebutuhan komunikasi dan akses internet. Meski begitu, beberapa titik permukiman di kawasan perbukitan masih sesekali mengalami ketidakstabilan sinyal.",
  "Sejumlah kafe, penginapan, dan fasilitas umum menyediakan Wi-Fi bagi pengunjung, termasuk di kawasan balai banjar dan beberapa objek wisata.",
  "Belum ada gerai resmi operator seluler di kawasan ini, tapi konter pulsa seperti Ayu S Cellular (Pelaga) dan ABS Cellular (Belok/Sidan) melayani kartu perdana, pengisian pulsa, dan paket data.",
];
