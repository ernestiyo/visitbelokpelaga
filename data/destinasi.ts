export type DesaSlug = "pelaga" | "belok-sidan";

export type KategoriDestinasi =
  | "Alam"
  | "Budaya"
  | "Agro"
  | "Petualangan"
  | "Religi"
  | "Panorama";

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

// Sumber utama koordinat & data lapangan: guidebook wisata dari kolaborator
// KKN, dicek-silang ke Google Maps (Juli 2026). Entri yang belum ada di
// guidebook/belum diverifikasi lapangan ditandai komentar "BELUM
// TERVERIFIKASI" per entri — highlight/tips/faq entri tsb masih dummy dari
// draf awal proyek dan perlu dicek ulang tim Proker 1.
//
// Catatan rekonsiliasi penting:
// - "Gunung Catur & Pura Puncak Mangu" (entri gabungan lama) dipecah jadi
//   dua entri terpisah ("Pura Puncak Mangu" & "Gunung Catur Via Pelaga")
//   karena keduanya secara fisik beda titik (puncak gunung vs bangunan
//   pura) dan guidebook mendata keduanya terpisah.
// - "Ladang Bunga Gumitir" diganti jadi "Marigold Garden" (nama resmi di
//   Google Maps: "Marigold (Gumitir Garden)") dengan koordinat & kategori
//   guidebook — koordinat/kategori/harga versi dummy sebelumnya keliru.
// - "Jembatan Tukad Bangkung" pindah desa (belok-sidan → pelaga) dan
//   kategori (Alam → Panorama) mengikuti data guidebook; ini titik
//   viewpoint/infrastruktur, bukan atraksi berbayar.
// - "Pelaga Eco Park" (versi lama, kategori Petualangan dengan wahana
//   flying fox) DIHAPUS dari daftar atraksi — guidebook menunjukkan nama
//   ini sebenarnya sebuah akomodasi eco-lodge (lihat data/lokasi.ts),
//   bukan taman wahana; konten flying fox/jembatan gantung versi lama
//   tidak didukung sumber manapun.
export const destinasiList: Destinasi[] = [
  {
    id: "pelaga-01",
    slug: "air-terjun-nungnung",
    desa: "pelaga",
    nama: "Air Terjun Nungnung",
    deskripsi:
      "Air terjun setinggi sekitar 50 meter dengan debit air deras sepanjang tahun, dikelilingi vegetasi hijau lebat. Dicapai dengan menuruni ratusan anak tangga dari area parkir.",
    kategori: "Alam",
    koordinat: { lat: -8.3317643, lng: 115.2273295 },
    jamBuka: "08.00 - 18.00 WITA",
    // Rp30.000 berasal dari review pengunjung Google Maps, BUKAN dari
    // guidebook maupun pengelola resmi — wajib dikonfirmasi sebelum rilis.
    hargaTiket: 30000,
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
          "Ya, pengunjung perlu menuruni ratusan anak tangga dari area parkir menuju dasar air terjun.",
      },
      {
        pertanyaan: "Berapa harga tiket masuk Air Terjun Nungnung?",
        jawaban:
          "Sekitar Rp30.000 per orang berdasarkan laporan pengunjung — belum ada konfirmasi resmi dari pengelola, sebaiknya siapkan uang tunai secukupnya.",
      },
    ],
  },
  {
    id: "pelaga-02",
    slug: "air-terjun-tukad-bangkung",
    desa: "pelaga",
    nama: "Air Terjun Tukad Bangkung",
    deskripsi:
      "Air terjun hidden gem di Banjar Bukian dengan suasana tenang dan udara sejuk, diakses lewat anak tangga yang dikelilingi pepohonan rimbun dan vegetasi hijau.",
    kategori: "Alam",
    koordinat: { lat: -8.3049042, lng: 115.234848 },
    jamBuka: "08.00 - 17.00 WITA",
    hargaTiket: null,
    highlight: [
      "Suasana tenang, belum seramai Air Terjun Nungnung",
      "Akses lewat anak tangga di antara pepohonan rimbun",
      "Berada di Banjar Bukian, satu koridor dengan Tikumbar Glamping",
    ],
    tips: [
      "Harga tiket belum tercantum resmi — konfirmasi ke warga/pengelola setempat sebelum berangkat",
    ],
    faq: [],
  },
  {
    id: "pelaga-03",
    slug: "pura-puncak-mangu",
    desa: "pelaga",
    nama: "Pura Puncak Mangu",
    deskripsi:
      "Pura Kahyangan Jagat di puncak Gunung Catur (±2.096 mdpl), penjaga arah barat laut Bali yang didedikasikan kepada Dewa Sangkara, menyimpan lingga batu kuno dari masa Megalitikum.",
    kategori: "Budaya",
    koordinat: { lat: -8.2699891, lng: 115.2198395 },
    jamBuka: "24 jam (tidak ada jam operasional resmi)",
    hargaTiket: null,
    highlight: [
      "Pura tertinggi di Bali dengan nilai spiritual tinggi",
      "Menyimpan lingga batu kuno dari masa Megalitikum",
      "Ditempuh lewat jalur trekking hutan menuju puncak Gunung Catur",
    ],
    tips: [
      "Kenakan pakaian sopan mengingat area ini adalah pura yang disucikan",
      "Gunakan jasa pemandu lokal karena jalur hutan mudah membingungkan tanpa penunjuk arah",
      "Mulai pendakian dini hari agar tiba di puncak saat cuaca masih cerah",
    ],
    faq: [
      {
        pertanyaan: "Apakah wisatawan non-Hindu boleh berkunjung?",
        jawaban:
          "Boleh, dengan tetap menjaga sopan santun dan mengikuti aturan adat setempat karena pura ini adalah tempat suci yang aktif digunakan untuk persembahyangan.",
      },
      {
        pertanyaan: "Kenapa disebut pura tertinggi di Bali?",
        jawaban:
          "Pura Puncak Mangu berada di puncak Gunung Catur, salah satu titik tertinggi di rangkaian pegunungan Bali, menjadikannya pura dengan lokasi paling tinggi di pulau ini.",
      },
      {
        pertanyaan: "Apakah perlu pemandu untuk trekking ke sini?",
        jawaban:
          "Sangat disarankan menggunakan pemandu lokal karena jalur hutan menuju puncak belum memiliki penunjuk arah yang lengkap.",
      },
    ],
  },
  {
    id: "pelaga-04",
    slug: "gunung-catur-via-pelaga",
    desa: "pelaga",
    nama: "Gunung Catur via Pelaga",
    deskripsi:
      "Gunung setinggi 2.096 mdpl dengan jalur trekking melintasi hutan hujan tropis, berpanorama Danau Beratan, Gunung Batur, dan Gunung Abang. Pendakian pulang-pergi sekitar 4-5 jam.",
    kategori: "Petualangan",
    koordinat: { lat: -8.247571, lng: 115.1859928 },
    jamBuka: "24 jam (disarankan mulai sebelum pukul 09.00)",
    hargaTiket: null,
    highlight: [
      "Puncak 2.096 mdpl dengan panorama Danau Beratan, Gunung Batur, dan Gunung Abang",
      "Jalur trekking melintasi hutan hujan tropis",
      "Satu jalur dengan Pura Puncak Mangu di titik tertinggi",
    ],
    tips: [
      "Mulai pendakian sebelum pukul 09.00 agar cuaca di puncak masih cerah",
      "Gunakan jasa pemandu lokal karena jalur hutan mudah membingungkan tanpa penunjuk arah",
      "Bawa perbekalan cukup — pendakian pulang-pergi memakan waktu sekitar 4-5 jam",
    ],
    faq: [
      {
        pertanyaan: "Berapa lama waktu pendakian ke Gunung Catur?",
        jawaban:
          "Pendakian pulang-pergi umumnya memakan waktu sekitar 4-5 jam tergantung kondisi fisik dan cuaca.",
      },
    ],
  },
  {
    id: "pelaga-05",
    slug: "goa-maria-ratu-surga",
    desa: "pelaga",
    nama: "Goa Maria Ratu Surga",
    deskripsi:
      "Tempat ziarah Katolik di tengah hamparan hijau Desa Pelaga, dikelilingi pepohonan rindang dan udara pegunungan yang segar. Pengunjung dapat berdoa Rosario, menyalakan lilin, atau menikmati keheningan.",
    kategori: "Religi",
    koordinat: { lat: -8.281186, lng: 115.2181405 },
    jamBuka: "Belum ada jam resmi (umumnya buka siang hari)",
    hargaTiket: null,
    highlight: [
      "Situs ziarah Katolik di tengah lanskap hijau Pelaga",
      "Suasana tenang untuk berdoa Rosario atau sekadar hening sejenak",
      "Udara sejuk khas dataran tinggi Petang",
    ],
    tips: [
      "Jaga ketenangan dan sikap sopan karena ini tempat ibadah aktif",
      "Belum ada jam operasional resmi — datang di siang hari sesuai praktik umum peziarah",
    ],
    faq: [],
  },
  {
    id: "pelaga-06",
    slug: "green-asparagus-ayulestari",
    desa: "pelaga",
    nama: "Green Asparagus Ayulestari",
    deskripsi:
      "Kebun asparagus di Banjar Bukian, salah satu sentra budidaya asparagus Desa Pelaga. Pengunjung dapat melihat langsung kebun dan proses dari penanaman hingga panen.",
    kategori: "Agro",
    koordinat: { lat: -8.2988449, lng: 115.2302853 },
    jamBuka: "09.00 - 17.00 WITA",
    hargaTiket: null,
    highlight: [
      "Sentra budidaya asparagus khas Pelaga",
      "Bisa melihat langsung proses tanam hingga panen",
      "Berlokasi di Banjar Bukian",
    ],
    tips: [],
    faq: [],
  },
  {
    id: "pelaga-07",
    slug: "lala-farm",
    desa: "pelaga",
    nama: "Lala Farm",
    deskripsi:
      "Kebun/peternakan lokal di kawasan Pelaga. Guidebook memasukkannya ke daftar atraksi tanpa deskripsi rinci — informasi lapangan masih perlu dilengkapi.",
    kategori: "Agro",
    koordinat: { lat: -8.3124672, lng: 115.2308395 },
    jamBuka: "Tidak tercantum",
    hargaTiket: null,
    highlight: [],
    tips: [
      "Belum ada deskripsi resmi dari guidebook maupun Google Maps — disarankan survei lapangan sebelum dipromosikan",
    ],
    faq: [],
  },
  {
    id: "pelaga-08",
    slug: "bali-jhon-swing",
    desa: "pelaga",
    nama: "Bali Jhon Swing",
    deskripsi:
      "Destinasi yang memadukan restoran, kafe, dan wahana ayunan (swing) dengan latar lembah dan perbukitan Pelaga. Biaya swing umumnya terpisah dari makanan.",
    kategori: "Petualangan",
    koordinat: { lat: -8.3322342, lng: 115.2280747 },
    jamBuka: "08.00 - 17.00 WITA",
    hargaTiket: 150000,
    highlight: [
      "Giant swing dengan latar lembah hijau Pelaga",
      "Spot foto dan video khas media sosial",
      "Ada kafe terpadu untuk istirahat sebelum/sesudah mencoba wahana",
    ],
    tips: [
      "Booking slot ayunan terlebih dahulu saat musim liburan karena kapasitas terbatas",
      "Ikuti instruksi keselamatan dari petugas sebelum mencoba wahana",
      "Datang pagi hari untuk mendapat cahaya terbaik untuk foto dan video",
    ],
    faq: [
      {
        pertanyaan: "Apakah harga tiket sudah termasuk makan di kafenya?",
        jawaban:
          "Tidak, biaya wahana swing terpisah dari menu kafe (kisaran Rp30.000-Rp100.000) yang ada di lokasi yang sama.",
      },
    ],
  },
  {
    id: "pelaga-09",
    slug: "jembatan-tukad-bangkung",
    desa: "pelaga",
    nama: "Jembatan Tukad Bangkung",
    deskripsi:
      "Jembatan tertinggi di Bali (pilar ±71 m, panjang 360 m) dengan panorama lembah dan hutan tropis Petang. Titik berhenti populer di sepanjang Jl. Catur dan patokan banyak warung sekitarnya.",
    kategori: "Panorama",
    koordinat: { lat: -8.2963712, lng: 115.2331854 },
    jamBuka: "24 jam",
    hargaTiket: null,
    highlight: [
      "Salah satu jembatan tertinggi di Asia, pilar setinggi ±71 meter",
      "Panorama lembah dan pegunungan dari ketinggian",
      "Titik patokan utama warung, kafe, dan rute sepeda di kawasan Petang",
    ],
    tips: [
      "Berhenti di area yang aman dan disediakan untuk berfoto, hindari berhenti di tengah jalur kendaraan",
      "Kunjungi saat cuaca cerah agar pemandangan lembah terlihat jelas tanpa kabut",
      "Bawa jaket karena angin di area jembatan cukup kencang",
    ],
    faq: [
      {
        pertanyaan: "Apakah ada biaya untuk menikmati pemandangan di jembatan ini?",
        jawaban:
          "Tidak ada biaya masuk karena jembatan ini merupakan akses jalan umum yang menghubungkan Pelaga dan Belok/Sidan.",
      },
    ],
  },
  // BELUM TERVERIFIKASI guidebook — data awal proyek, perlu dicek lapangan
  // oleh tim Proker 1 sebelum dipublikasikan sebagai fakta final.
  {
    id: "pelaga-10",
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
        pertanyaan: "Berapa harga tiket masuk kawasan ini?",
        jawaban:
          "Tiket masuk sekitar Rp30.000 per orang, dengan biaya tambahan untuk paket tur edukasi kebun.",
      },
    ],
  },
  {
    id: "pelaga-11",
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
    ],
  },
  {
    id: "pelaga-12",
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
    ],
    faq: [],
  },
  {
    id: "belok-sidan-01",
    slug: "marigold-garden",
    desa: "belok-sidan",
    nama: "Marigold Garden",
    deskripsi:
      "Hamparan kebun bunga marigold jingga yang jadi ikon lanskap pedesaan Belok/Sidan, terdaftar di Google Maps sebagai 'Marigold (Gumitir Garden)'. Paling cantik saat musim mekar, pagi (07.00-09.00) atau sore (15.00-17.00).",
    kategori: "Agro",
    koordinat: { lat: -8.2810061, lng: 115.2387154 },
    jamBuka: "24 jam (kebun terbuka; musiman — cek musim mekar dulu)",
    hargaTiket: null,
    highlight: [
      "Hamparan bunga marigold/gumitir jingga ikonik Belok/Sidan",
      "Latar pegunungan dan udara sejuk dataran tinggi",
      "Spot foto favorit wisatawan dan fotografer",
    ],
    tips: [
      "Kunjungi pagi (07.00-09.00) atau sore (15.00-17.00) saat cahaya paling bagus untuk foto",
      "Mekarnya musiman — cek dulu kondisi kebun sebelum datang jauh-jauh",
      "Hormati area tanam petani, tetap berada di jalur yang disediakan",
    ],
    faq: [
      {
        pertanyaan: "Apakah bunga marigold mekar sepanjang tahun?",
        jawaban:
          "Tidak, kebun ini musiman — sebaiknya konfirmasi kondisi mekar kebun sebelum berkunjung.",
      },
    ],
  },
  {
    id: "belok-sidan-02",
    slug: "air-terjun-penikit",
    desa: "belok-sidan",
    nama: "Air Terjun Penikit",
    deskripsi:
      "Air terjun tersembunyi di Desa Belok/Sidan yang dicapai lewat jalan setapak di antara pepohonan hijau, terdaftar di Google Maps sebagai 'Niagara Penikit' (Banjar Penikit). Suasananya jauh lebih sepi dibanding destinasi populer lain.",
    kategori: "Alam",
    koordinat: { lat: -8.3428156, lng: 115.2337165 },
    jamBuka: "08.00 - 18.00 WITA",
    hargaTiket: null,
    highlight: [
      "Suasana tersembunyi dan jauh lebih sepi dibanding air terjun populer lain",
      "Berada di Banjar Penikit, dikelilingi pepohonan hijau",
      "Beberapa review menyebut ada sumber air hangat di sekitarnya",
    ],
    tips: [
      "Gunakan alas kaki anti-selip karena jalan setapak menuju lokasi bisa licin",
    ],
    faq: [],
  },
  {
    id: "belok-sidan-03",
    slug: "asparagus-belok-sidan",
    desa: "belok-sidan",
    nama: "Asparagus Belok Sidan",
    deskripsi:
      "Kebun asparagus di Banjar Penikit dengan hasil panen berkualitas dan proses panen yang ditangani petani berpengalaman.",
    kategori: "Agro",
    koordinat: { lat: -8.3476935, lng: 115.2337712 },
    jamBuka: "07.00 - 17.00 WITA",
    hargaTiket: null,
    highlight: [
      "Sentra budidaya asparagus di Banjar Penikit",
      "Ditangani langsung oleh petani berpengalaman",
    ],
    tips: [],
    faq: [],
  },
  {
    id: "belok-sidan-04",
    slug: "badung-agro-techno-park",
    desa: "belok-sidan",
    nama: "Badung Agro Techno Park",
    deskripsi:
      "Pusat pengembangan pertanian dataran tinggi Badung Utara yang memadukan budidaya, inovasi, edukasi, dan agrowisata. Daya tarik utamanya budidaya kopi Arabika.",
    kategori: "Agro",
    koordinat: { lat: -8.2905901, lng: 115.2390615 },
    jamBuka: "09.00 - 19.00 WITA",
    hargaTiket: null,
    highlight: [
      "Pusat edukasi dan inovasi pertanian dataran tinggi Badung Utara",
      "Fokus budidaya kopi Arabika",
      "Ada kafe di dalam kawasan (Kopi Bali Arabica Badung ATP)",
    ],
    tips: [
      "Parkir dan masuk kawasan umumnya gratis menurut review pengunjung",
    ],
    faq: [],
  },
  {
    id: "belok-sidan-05",
    slug: "bali-beans-plantation",
    desa: "belok-sidan",
    nama: "Bali Beans Plantation",
    deskripsi:
      "Perkebunan dan pusat pengolahan kopi berkonsep crop to cup, lengkap dengan fasilitas roasting, tur kebun, dan paket coffee tasting kopi Arabika Bali organik.",
    kategori: "Agro",
    koordinat: { lat: -8.2564276, lng: 115.2450343 },
    jamBuka: "09.00 - 16.00 WITA (Minggu s/d 17.00)",
    hargaTiket: null,
    highlight: [
      "Konsep crop to cup — lihat langsung proses kebun hingga roasting",
      "Paket coffee tasting kopi Arabika Bali organik",
      "Ada cafe terpadu di lokasi yang sama",
    ],
    tips: [],
    faq: [],
  },
  // BELUM TERVERIFIKASI guidebook — data awal proyek, perlu dicek lapangan
  // oleh tim Proker 1 sebelum dipublikasikan sebagai fakta final.
  {
    id: "belok-sidan-06",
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
    ],
    faq: [],
  },
  {
    id: "belok-sidan-07",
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
    ],
    tips: [
      "Gunakan pemandu lokal karena jalur hutan cukup luas dan mudah membingungkan",
      "Bawa jaket tebal karena suhu di dalam hutan bisa lebih dingin dari perkiraan",
    ],
    faq: [],
  },
  {
    id: "belok-sidan-08",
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
    ],
    tips: [
      "Kunjungi saat musim panen jeruk untuk pengalaman memetik terbaik",
    ],
    faq: [],
  },
];
