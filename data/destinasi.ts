export type DesaSlug = "pelaga" | "belok-sidan";

export type KategoriDestinasi = "Alam" | "Budaya" | "Agro" | "Petualangan";

export interface Koordinat {
  lat: number;
  lng: number;
}

export interface FaqItem {
  pertanyaan: string;
  jawaban: string;
}

export interface Destinasi {
  id: string;
  slug: string;
  desa: DesaSlug;
  nama: string;
  deskripsi: string;
  kategori: KategoriDestinasi;
  koordinat: Koordinat;
  jamBuka: string;
  hargaTiket: number | null;
  highlight: string[];
  tips: string[];
  faq: FaqItem[];
}

// Koordinat bersifat perkiraan berdasarkan lokasi umum di Kecamatan Petang —
// akan diverifikasi dan diperhalus oleh tim Proker 2 (peta interaktif).
export const destinasiList: Destinasi[] = [
  {
    id: "pelaga-01",
    slug: "air-terjun-nungnung",
    desa: "pelaga",
    nama: "Air Terjun Nungnung",
    deskripsi:
      "Air terjun setinggi sekitar 50 meter yang tersembunyi di lembah hijau Pelaga, salah satu air terjun tertinggi dan terpopuler di Bali.",
    kategori: "Alam",
    koordinat: { lat: -8.3009, lng: 115.1447 },
    jamBuka: "08.00 - 18.00 WITA",
    hargaTiket: 20000,
    highlight: [
      "Air terjun tertinggi di kawasan Petang",
      "Tangga turun dengan pemandangan lembah hijau",
      "Kolam alami untuk berenang di bawah air terjun",
    ],
    tips: [
      "Datang pagi hari agar debit air masih jernih dan area belum ramai",
      "Gunakan alas kaki anti-selip karena anak tangga menuju air terjun cukup curam dan licin",
      "Bawa baju ganti jika berencana berenang di kolam bawah air terjun",
    ],
    faq: [
      {
        pertanyaan: "Berapa tinggi Air Terjun Nungnung?",
        jawaban:
          "Air Terjun Nungnung memiliki ketinggian sekitar 50 meter, menjadikannya salah satu air terjun tertinggi di Bali.",
      },
      {
        pertanyaan: "Apakah perlu trekking untuk mencapai lokasi?",
        jawaban:
          "Ya, pengunjung perlu menuruni sekitar 500 anak tangga dari area parkir menuju dasar air terjun.",
      },
      {
        pertanyaan: "Apakah aman untuk anak-anak dan lansia?",
        jawaban:
          "Jalur tangga cukup curam dan panjang sehingga disarankan didampingi dan menggunakan alas kaki yang sesuai; anak-anak dan lansia sebaiknya berhati-hati.",
      },
      {
        pertanyaan: "Berapa harga tiket masuk Air Terjun Nungnung?",
        jawaban:
          "Harga tiket masuk sekitar Rp20.000 per orang, belum termasuk biaya parkir kendaraan.",
      },
    ],
  },
  {
    id: "pelaga-02",
    slug: "pelaga-eco-park",
    desa: "pelaga",
    nama: "Pelaga Eco Park",
    deskripsi:
      "Taman wisata alam dengan wahana petualangan seperti flying fox dan jembatan gantung di tengah perkebunan dataran tinggi Pelaga.",
    kategori: "Petualangan",
    koordinat: { lat: -8.2751, lng: 115.1962 },
    jamBuka: "08.00 - 17.00 WITA",
    hargaTiket: 50000,
    highlight: [
      "Flying fox dengan pemandangan lembah dan perkebunan",
      "Jembatan gantung dan spot foto ikonik",
      "Udara sejuk khas dataran tinggi 700 mdpl",
    ],
    tips: [
      "Kenakan pakaian dan sepatu yang nyaman untuk aktivitas outdoor",
      "Bawa jaket karena suhu udara cukup dingin terutama pagi dan sore hari",
      "Pesan wahana flying fox lebih awal saat akhir pekan karena antrean bisa panjang",
    ],
    faq: [
      {
        pertanyaan: "Wahana apa saja yang tersedia di Pelaga Eco Park?",
        jawaban:
          "Tersedia flying fox, jembatan gantung, dan beberapa spot foto di area perkebunan dan lembah sekitarnya.",
      },
      {
        pertanyaan: "Apakah cocok untuk keluarga dengan anak-anak?",
        jawaban:
          "Cocok, tersedia wahana dengan tingkat kesulitan berbeda sehingga bisa disesuaikan dengan usia pengunjung.",
      },
      {
        pertanyaan: "Berapa biaya masuk Pelaga Eco Park?",
        jawaban:
          "Tiket masuk berkisar Rp50.000 per orang, dengan biaya tambahan untuk wahana tertentu seperti flying fox.",
      },
      {
        pertanyaan: "Apakah tersedia fasilitas parkir dan toilet?",
        jawaban:
          "Ya, tersedia area parkir kendaraan roda dua dan empat, serta toilet umum di sekitar area taman.",
      },
    ],
  },
  {
    id: "pelaga-03",
    slug: "gunung-catur-pura-puncak-mangu",
    desa: "pelaga",
    nama: "Gunung Catur & Pura Puncak Mangu",
    deskripsi:
      "Pura tertinggi di Bali yang berada di puncak Gunung Catur, ditempuh dengan jalur trekking hutan yang menjadi tujuan spiritual sekaligus pendakian.",
    kategori: "Budaya",
    koordinat: { lat: -8.2483, lng: 115.1614 },
    jamBuka: "24 jam (disarankan pendakian dini hari)",
    hargaTiket: null,
    highlight: [
      "Pura tertinggi di Bali dengan nilai spiritual tinggi",
      "Jalur trekking hutan alami menuju puncak",
      "Pemandangan matahari terbit di atas awan",
    ],
    tips: [
      "Gunakan jasa pemandu lokal karena jalur hutan mudah membingungkan tanpa penunjuk arah",
      "Mulai pendakian dini hari (sekitar pukul 03.00-04.00) agar tiba di puncak saat matahari terbit",
      "Kenakan pakaian sopan mengingat area ini adalah pura yang disucikan",
    ],
    faq: [
      {
        pertanyaan: "Berapa lama waktu pendakian ke Pura Puncak Mangu?",
        jawaban:
          "Pendakian umumnya memakan waktu 2-3 jam tergantung kondisi fisik dan cuaca.",
      },
      {
        pertanyaan: "Apakah wisatawan non-Hindu boleh berkunjung?",
        jawaban:
          "Boleh, dengan tetap menjaga sopan santun dan mengikuti aturan adat setempat karena pura ini adalah tempat suci yang aktif digunakan untuk persembahyangan.",
      },
      {
        pertanyaan: "Apakah perlu pemandu untuk trekking ke sini?",
        jawaban:
          "Sangat disarankan menggunakan pemandu lokal karena jalur hutan menuju puncak belum memiliki penunjuk arah yang lengkap.",
      },
      {
        pertanyaan: "Kenapa disebut pura tertinggi di Bali?",
        jawaban:
          "Pura Puncak Mangu berada di puncak Gunung Catur, salah satu titik tertinggi di rangkaian pegunungan Bali, menjadikannya pura dengan lokasi paling tinggi di pulau ini.",
      },
    ],
  },
  {
    id: "pelaga-04",
    slug: "agro-farming-cultural-hub",
    desa: "pelaga",
    nama: "Agro Farming & Cultural Hub",
    deskripsi:
      "Kawasan agrowisata yang memadukan edukasi perkebunan asparagus, kopi, dan jeruk dengan pengalaman budaya khas masyarakat Pelaga.",
    kategori: "Agro",
    koordinat: { lat: -8.2792, lng: 115.1935 },
    jamBuka: "09.00 - 16.00 WITA",
    hargaTiket: 30000,
    highlight: [
      "Edukasi budidaya asparagus dan kopi khas dataran tinggi",
      "Pengalaman memetik langsung hasil kebun",
      "Pertunjukan budaya dan kerajinan lokal",
    ],
    tips: [
      "Pesan paket tur edukasi kebun terlebih dahulu untuk mendapat pemandu petani lokal",
      "Sempatkan mencicipi kopi hasil olahan petani setempat di area kedai",
      "Datang pada musim panen asparagus atau jeruk untuk pengalaman memetik terbaik",
    ],
    faq: [
      {
        pertanyaan: "Aktivitas apa saja yang bisa dilakukan di sini?",
        jawaban:
          "Pengunjung bisa mengikuti tur edukasi kebun asparagus dan kopi, mencicipi hasil olahan, serta menyaksikan pertunjukan budaya lokal.",
      },
      {
        pertanyaan: "Apakah tersedia produk yang bisa dibeli langsung?",
        jawaban:
          "Ya, tersedia hasil kebun seperti kopi, asparagus, dan jeruk yang bisa dibeli langsung dari petani setempat.",
      },
      {
        pertanyaan: "Apakah cocok untuk kunjungan rombongan atau study tour?",
        jawaban:
          "Sangat cocok, lokasi ini kerap menjadi tujuan study tour dan kunjungan edukasi pertanian dataran tinggi.",
      },
      {
        pertanyaan: "Berapa harga tiket masuk kawasan ini?",
        jawaban:
          "Tiket masuk sekitar Rp30.000 per orang, dengan biaya tambahan untuk paket tur edukasi kebun.",
      },
    ],
  },
  {
    id: "pelaga-05",
    slug: "trekking-semanik",
    desa: "pelaga",
    nama: "Trekking Semanik",
    deskripsi:
      "Jalur trekking melewati perbukitan dan aliran sungai Semanik dengan pemandangan sawah terasering dan hutan tropis dataran tinggi.",
    kategori: "Petualangan",
    koordinat: { lat: -8.2668, lng: 115.1889 },
    jamBuka: "07.00 - 17.00 WITA",
    hargaTiket: 25000,
    highlight: [
      "Jalur trekking melintasi sungai dan sawah terasering",
      "Udara sejuk dan pemandangan hutan tropis",
      "Cocok untuk trekking ringan hingga menengah",
    ],
    tips: [
      "Gunakan sepatu trekking karena jalur melewati beberapa titik penyeberangan sungai",
      "Bawa air minum yang cukup karena minim warung di sepanjang jalur",
      "Ikuti pemandu lokal terutama saat musim hujan karena debit sungai bisa naik",
    ],
    faq: [
      {
        pertanyaan: "Berapa lama waktu tempuh trekking Semanik?",
        jawaban:
          "Trekking umumnya memakan waktu 2-4 jam tergantung rute dan kecepatan berjalan kelompok.",
      },
      {
        pertanyaan: "Apakah jalur ini aman untuk pemula?",
        jawaban:
          "Aman untuk pemula dengan kondisi fisik cukup baik, namun tetap disarankan didampingi pemandu lokal.",
      },
      {
        pertanyaan: "Apa yang membuat trekking ini berbeda dari jalur lain di Pelaga?",
        jawaban:
          "Jalur ini menonjolkan kombinasi sawah terasering, aliran sungai Semanik, dan hutan tropis dalam satu rute trekking.",
      },
      {
        pertanyaan: "Apakah tersedia pemandu lokal di lokasi?",
        jawaban:
          "Tersedia, pengunjung dapat menyewa pemandu dari kelompok sadar wisata setempat sebelum memulai trekking.",
      },
    ],
  },
  {
    id: "pelaga-06",
    slug: "bali-jhon-swing",
    desa: "pelaga",
    nama: "Bali Jhon Swing",
    deskripsi:
      "Wahana ayunan raksasa (giant swing) dengan latar belakang lembah dan hutan Pelaga, populer untuk berburu foto dan video ekstrem.",
    kategori: "Petualangan",
    koordinat: { lat: -8.2839, lng: 115.1978 },
    jamBuka: "08.00 - 18.00 WITA",
    hargaTiket: 150000,
    highlight: [
      "Giant swing dengan latar lembah hijau Pelaga",
      "Spot foto dan video khas media sosial",
      "Beberapa pilihan ayunan dengan ketinggian berbeda",
    ],
    tips: [
      "Booking slot ayunan terlebih dahulu saat musim liburan karena kapasitas terbatas",
      "Ikuti instruksi keselamatan dari petugas sebelum mencoba wahana",
      "Datang pagi hari untuk mendapat cahaya terbaik untuk foto dan video",
    ],
    faq: [
      {
        pertanyaan: "Apakah Bali Jhon Swing aman digunakan?",
        jawaban:
          "Wahana ini dioperasikan dengan pengawasan petugas dan peralatan keamanan standar, namun pengunjung tetap perlu mengikuti arahan sebelum mencoba.",
      },
      {
        pertanyaan: "Berapa harga tiket untuk mencoba wahana ayunan?",
        jawaban:
          "Harga bervariasi mulai sekitar Rp150.000 tergantung jenis dan ketinggian ayunan yang dipilih.",
      },
      {
        pertanyaan: "Apakah ada batasan usia atau berat badan?",
        jawaban:
          "Ada batasan tertentu terkait usia minimum dan berat badan maksimum demi keamanan, sebaiknya dikonfirmasi langsung ke pengelola sebelum berkunjung.",
      },
      {
        pertanyaan: "Apakah tersedia layanan foto dan video profesional?",
        jawaban:
          "Tersedia, pengelola biasanya menyediakan jasa dokumentasi foto dan video sebagai paket tambahan.",
      },
    ],
  },
  {
    id: "pelaga-07",
    slug: "desa-wisata-pucak-tinggan",
    desa: "pelaga",
    nama: "Desa Wisata Pucak Tinggan",
    deskripsi:
      "Desa wisata berbasis masyarakat yang menawarkan pengalaman budaya, kuliner lokal, dan pemandangan perkebunan dataran tinggi Pelaga.",
    kategori: "Budaya",
    koordinat: { lat: -8.2705, lng: 115.2011 },
    jamBuka: "08.00 - 17.00 WITA",
    hargaTiket: null,
    highlight: [
      "Pengalaman budaya dan interaksi langsung dengan masyarakat lokal",
      "Kuliner khas dataran tinggi Pelaga",
      "Pemandangan perkebunan dan perbukitan hijau",
    ],
    tips: [
      "Hubungi kelompok sadar wisata setempat untuk mengatur kunjungan dan paket budaya",
      "Coba kuliner lokal seperti olahan kopi dan hasil kebun setempat",
      "Sempatkan berbincang dengan warga untuk mengenal kehidupan sehari-hari desa",
    ],
    faq: [
      {
        pertanyaan: "Apa yang membuat Desa Wisata Pucak Tinggan unik?",
        jawaban:
          "Desa ini menawarkan pengalaman berbasis masyarakat dengan interaksi langsung, bukan sekadar kunjungan spot foto biasa.",
      },
      {
        pertanyaan: "Apakah tiket masuk dikenakan biaya?",
        jawaban:
          "Kunjungan umum ke desa tidak dikenakan tiket masuk, namun paket wisata budaya atau kuliner memiliki biaya tersendiri.",
      },
      {
        pertanyaan: "Apakah tersedia homestay di sekitar desa ini?",
        jawaban:
          "Tersedia beberapa homestay yang dikelola warga setempat bagi wisatawan yang ingin menginap lebih lama.",
      },
      {
        pertanyaan: "Bagaimana cara mengatur kunjungan ke desa ini?",
        jawaban:
          "Wisatawan disarankan menghubungi kelompok sadar wisata (Pokdarwis) setempat terlebih dahulu untuk mengatur jadwal dan pemandu.",
      },
    ],
  },
  {
    id: "belok-sidan-01",
    slug: "ladang-bunga-gumitir",
    desa: "belok-sidan",
    nama: "Ladang Bunga Gumitir",
    deskripsi:
      "Hamparan ladang bunga gumitir oranye khas Belok/Sidan di ketinggian 1.500 mdpl, ikon utama desa yang populer untuk fotografi.",
    kategori: "Alam",
    koordinat: { lat: -8.2201, lng: 115.1932 },
    jamBuka: "07.00 - 17.00 WITA",
    hargaTiket: 15000,
    highlight: [
      "Hamparan bunga gumitir oranye ikonik Belok/Sidan",
      "Latar pegunungan dan udara sejuk 1.500 mdpl",
      "Spot foto favorit wisatawan dan fotografer",
    ],
    tips: [
      "Kunjungi pagi hari saat bunga masih segar dan cahaya matahari lembut untuk foto",
      "Bawa jaket karena suhu di ketinggian ini cukup dingin, terutama pagi hari",
      "Hormati area tanam petani, tetap berada di jalur yang disediakan",
    ],
    faq: [
      {
        pertanyaan: "Kapan waktu terbaik berkunjung ke Ladang Bunga Gumitir?",
        jawaban:
          "Pagi hari antara pukul 07.00-10.00 adalah waktu terbaik karena bunga masih segar dan cahaya matahari mendukung untuk fotografi.",
      },
      {
        pertanyaan: "Apakah bunga gumitir mekar sepanjang tahun?",
        jawaban:
          "Bunga gumitir umumnya dapat ditemukan sepanjang tahun, namun kepadatan mekar bisa bervariasi tergantung musim tanam petani.",
      },
      {
        pertanyaan: "Berapa harga tiket masuk ladang bunga ini?",
        jawaban:
          "Tiket masuk sekitar Rp15.000 per orang untuk mendukung pemeliharaan lahan oleh petani lokal.",
      },
      {
        pertanyaan: "Apakah bunga gumitir bisa dipetik atau dibeli?",
        jawaban:
          "Pengunjung sebaiknya tidak memetik bunga secara bebas; beberapa area menyediakan bunga potong yang bisa dibeli langsung dari petani.",
      },
    ],
  },
  {
    id: "belok-sidan-02",
    slug: "air-terjun-sudamala",
    desa: "belok-sidan",
    nama: "Air Terjun Sudamala",
    deskripsi:
      "Air terjun tersembunyi di hutan Belok/Sidan yang masih alami, ditempuh dengan trekking pendek melewati kebun jeruk dan kopi warga.",
    kategori: "Alam",
    koordinat: { lat: -8.2148, lng: 115.1877 },
    jamBuka: "08.00 - 17.00 WITA",
    hargaTiket: 15000,
    highlight: [
      "Suasana alami dan masih jarang dikunjungi wisatawan",
      "Trekking pendek melewati kebun jeruk dan kopi warga",
      "Air jernih langsung dari hutan dataran tinggi",
    ],
    tips: [
      "Gunakan jasa pemandu lokal karena akses jalan menuju lokasi belum sepenuhnya jelas",
      "Kenakan alas kaki anti-selip karena jalur trekking bisa licin saat musim hujan",
      "Jaga kebersihan area karena air terjun ini masih alami dan minim fasilitas",
    ],
    faq: [
      {
        pertanyaan: "Seberapa sulit akses menuju Air Terjun Sudamala?",
        jawaban:
          "Akses membutuhkan trekking pendek sekitar 20-30 menit melewati kebun warga dengan jalur setapak yang belum sepenuhnya diperkeras.",
      },
      {
        pertanyaan: "Apakah tersedia fasilitas seperti toilet dan warung?",
        jawaban:
          "Fasilitas masih terbatas karena lokasi ini relatif alami; disarankan membawa bekal dan air minum sendiri.",
      },
      {
        pertanyaan: "Apakah aman untuk berenang di air terjun ini?",
        jawaban:
          "Kolam di bawah air terjun bisa digunakan untuk berenang dengan hati-hati, terutama saat debit air normal dan tidak dalam kondisi hujan deras.",
      },
      {
        pertanyaan: "Apakah perlu pemandu untuk berkunjung ke sini?",
        jawaban:
          "Sangat disarankan menggunakan pemandu lokal karena jalur menuju lokasi belum memiliki penunjuk arah yang lengkap.",
      },
    ],
  },
  {
    id: "belok-sidan-03",
    slug: "jembatan-tukad-bangkung",
    desa: "belok-sidan",
    nama: "Jembatan Tukad Bangkung",
    deskripsi:
      "Salah satu jembatan tertinggi di Asia yang menghubungkan Pelaga dan Belok/Sidan, menawarkan panorama lembah dan pegunungan dari ketinggian.",
    kategori: "Alam",
    koordinat: { lat: -8.2551, lng: 115.1479 },
    jamBuka: "24 jam",
    hargaTiket: null,
    highlight: [
      "Salah satu jembatan tertinggi di Asia",
      "Panorama lembah dan pegunungan dari ketinggian",
      "Akses utama penghubung Pelaga dan Belok/Sidan",
    ],
    tips: [
      "Berhenti di area yang aman dan disediakan untuk berfoto, hindari berhenti di tengah jalur kendaraan",
      "Kunjungi saat cuaca cerah agar pemandangan lembah terlihat jelas tanpa kabut",
      "Bawa jaket karena angin di area jembatan cukup kencang",
    ],
    faq: [
      {
        pertanyaan: "Seberapa tinggi Jembatan Tukad Bangkung?",
        jawaban:
          "Jembatan ini memiliki ketinggian sekitar 71 meter dari dasar lembah, menjadikannya salah satu jembatan tertinggi di Asia.",
      },
      {
        pertanyaan: "Apakah ada biaya untuk menikmati pemandangan di jembatan ini?",
        jawaban:
          "Tidak ada biaya masuk karena jembatan ini merupakan akses jalan umum yang menghubungkan Pelaga dan Belok/Sidan.",
      },
      {
        pertanyaan: "Apakah tersedia area untuk berhenti dan berfoto?",
        jawaban:
          "Tersedia beberapa titik pinggir jalan yang relatif aman untuk berhenti sejenak dan mengambil foto pemandangan lembah.",
      },
      {
        pertanyaan: "Apakah jembatan ini juga jalur utama menuju Belok/Sidan?",
        jawaban:
          "Ya, jembatan ini menjadi akses utama yang menghubungkan Desa Pelaga dengan Desa Belok/Sidan di dataran yang lebih tinggi.",
      },
    ],
  },
  {
    id: "belok-sidan-04",
    slug: "trekking-hutan",
    desa: "belok-sidan",
    nama: "Trekking Hutan Belok/Sidan",
    deskripsi:
      "Jalur trekking melintasi hutan alami dataran tinggi 1.500 mdpl dengan udara sejuk dan vegetasi lebat khas pegunungan Bali utara.",
    kategori: "Petualangan",
    koordinat: { lat: -8.2115, lng: 115.1958 },
    jamBuka: "07.00 - 16.00 WITA",
    hargaTiket: 25000,
    highlight: [
      "Jalur hutan alami di ketinggian 1.500 mdpl",
      "Udara sejuk dan vegetasi hutan pegunungan yang lebat",
      "Kesempatan mengamati flora dan fauna dataran tinggi",
    ],
    tips: [
      "Gunakan pemandu lokal karena jalur hutan cukup luas dan mudah membingungkan",
      "Bawa jaket tebal karena suhu di dalam hutan bisa lebih dingin dari perkiraan",
      "Hindari trekking saat hujan deras karena jalur tanah bisa licin dan berbahaya",
    ],
    faq: [
      {
        pertanyaan: "Berapa lama waktu trekking hutan di Belok/Sidan?",
        jawaban:
          "Trekking umumnya memakan waktu 3-5 jam tergantung rute dan tujuan akhir yang dipilih.",
      },
      {
        pertanyaan: "Apakah trekking ini cocok untuk pemula?",
        jawaban:
          "Trekking ini lebih menantang dibanding jalur di Pelaga sehingga lebih cocok untuk pengunjung dengan pengalaman trekking dasar.",
      },
      {
        pertanyaan: "Apakah perlu izin khusus untuk trekking di hutan ini?",
        jawaban:
          "Pengunjung disarankan melapor dan menggunakan pemandu dari kelompok sadar wisata setempat sebelum memasuki jalur hutan.",
      },
      {
        pertanyaan: "Apa daya tarik utama trekking hutan ini?",
        jawaban:
          "Vegetasi hutan pegunungan yang masih alami serta suhu sejuk khas ketinggian 1.500 mdpl menjadi daya tarik utamanya.",
      },
    ],
  },
  {
    id: "belok-sidan-05",
    slug: "kebun-jeruk-kopi",
    desa: "belok-sidan",
    nama: "Kebun Jeruk & Kopi",
    deskripsi:
      "Perkebunan jeruk dan kopi warga Belok/Sidan yang menawarkan pengalaman memetik langsung dan mencicipi hasil kebun dataran tinggi 1.500 mdpl.",
    kategori: "Agro",
    koordinat: { lat: -8.2179, lng: 115.1901 },
    jamBuka: "08.00 - 16.00 WITA",
    hargaTiket: 20000,
    highlight: [
      "Pengalaman memetik jeruk dan kopi langsung dari kebun",
      "Mencicipi kopi hasil olahan petani lokal",
      "Pemandangan kebun bertingkat di dataran tinggi",
    ],
    tips: [
      "Kunjungi saat musim panen jeruk untuk pengalaman memetik terbaik",
      "Sempatkan mencicipi kopi lokal yang diseduh langsung oleh petani",
      "Pesan paket kunjungan kebun terlebih dahulu ke kelompok tani setempat",
    ],
    faq: [
      {
        pertanyaan: "Kapan musim panen jeruk di Belok/Sidan?",
        jawaban:
          "Musim panen jeruk umumnya berlangsung beberapa kali dalam setahun, sebaiknya dikonfirmasi langsung ke kelompok tani setempat untuk jadwal terkini.",
      },
      {
        pertanyaan: "Apakah pengunjung bisa memetik jeruk atau kopi sendiri?",
        jawaban:
          "Bisa, tersedia paket kunjungan kebun yang memungkinkan wisatawan memetik langsung dengan didampingi petani.",
      },
      {
        pertanyaan: "Apakah hasil kebun bisa dibeli untuk dibawa pulang?",
        jawaban:
          "Ya, jeruk dan kopi hasil kebun bisa dibeli langsung dari petani sebagai oleh-oleh khas Belok/Sidan.",
      },
      {
        pertanyaan: "Berapa biaya untuk mengikuti tur kebun ini?",
        jawaban:
          "Biaya tur kebun sekitar Rp20.000 per orang, termasuk sesi mencicipi kopi hasil olahan petani.",
      },
    ],
  },
];
