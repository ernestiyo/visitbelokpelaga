// Sumber: "Menjelajahi Bali dalam Setiap Perayaan — Calendar of Event 2026"
// Dipakai untuk kalender interaktif hari suci & perayaan di /panduan, membantu
// wisatawan merencanakan waktu kunjungan (mis. menghindari Nyepi, atau sengaja
// datang saat Galungan/Kuningan untuk melihat suasana desa).

export interface AcaraKalender {
  id: string;
  /** ISO date, YYYY-MM-DD */
  tanggal: string;
  nama: string;
  deskripsi: string;
}

export const BULAN_LABEL = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
] as const;

export const kalenderAcaraList: AcaraKalender[] = [
  {
    id: "tumpek-krulut-jan",
    tanggal: "2026-01-03",
    nama: "Tumpek Krulut",
    deskripsi:
      "Hari suci yang didedikasikan untuk kasih sayang, keharmonisan, serta pelestarian seni dan budaya. Masyarakat menghaturkan persembahan sebagai ungkapan syukur, dan di beberapa daerah upacara juga dilakukan pada gamelan serta alat musik tradisional.",
  },
  {
    id: "purnama-kepitu",
    tanggal: "2026-01-03",
    nama: "Purnama Sasih Kepitu",
    deskripsi:
      "Hari suci yang diperingati setiap bulan purnama. Masyarakat melaksanakan persembahyangan di pura keluarga maupun pura umum sebagai ungkapan syukur serta memohon keselamatan, kesejahteraan, dan kerahayuan bagi seluruh alam.",
  },
  {
    id: "tumpek-kandang-feb",
    tanggal: "2026-02-07",
    nama: "Tumpek Kandang",
    deskripsi:
      "Hari suci untuk menghormati dan mendoakan hewan sebagai bagian dari ciptaan Tuhan. Masyarakat memberikan sesajen kepada hewan peliharaan maupun ternak sebagai ungkapan syukur sekaligus memohon kesehatan bagi hewan-hewan tersebut.",
  },
  {
    id: "tilem-kesanga",
    tanggal: "2026-02-17",
    nama: "Tilem Sasih Kesanga",
    deskripsi:
      "Hari suci yang diperingati saat bulan mati dalam kalender Saka Bali. Umat Hindu melaksanakan persembahyangan sebagai bentuk penyucian diri serta memohon keseimbangan lahir dan batin.",
  },
  {
    id: "tumpek-wayang",
    tanggal: "2026-03-14",
    nama: "Tumpek Wayang",
    deskripsi:
      "Hari suci yang berkaitan dengan seni pewayangan dan kesenian tradisional Bali. Dilakukan upacara penyucian terhadap wayang serta perlengkapan pertunjukan sebagai bentuk penghormatan terhadap warisan budaya.",
  },
  {
    id: "nyepi",
    tanggal: "2026-03-19",
    nama: "Hari Raya Nyepi",
    deskripsi:
      "Tahun Baru Saka yang diperingati lewat Catur Brata Penyepian (amati geni, amati karya, amati lelungan, amati lelanguan). Selama 24 jam seluruh Bali hening total — akses ke desa dan destinasi wisata ditutup, siapkan rencana kunjungan di luar tanggal ini.",
  },
  {
    id: "ngembak-geni",
    tanggal: "2026-03-20",
    nama: "Ngembak Geni",
    deskripsi:
      "Diperingati sehari setelah Nyepi sebagai simbol dimulainya kehidupan baru. Masyarakat kembali beraktivitas dan saling mengunjungi keluarga maupun kerabat untuk mempererat tali persaudaraan.",
  },
  {
    id: "saraswati-apr",
    tanggal: "2026-04-04",
    nama: "Hari Raya Saraswati",
    deskripsi:
      "Hari suci untuk memuliakan Dewi Saraswati sebagai simbol ilmu pengetahuan, seni, dan kebijaksanaan. Umat Hindu menghaturkan persembahan pada buku, lontar, dan sarana belajar.",
  },
  {
    id: "pagerwesi-apr",
    tanggal: "2026-04-08",
    nama: "Hari Raya Pagerwesi",
    deskripsi:
      "Momentum memperkokoh keimanan dan keteguhan hati. Melalui persembahyangan di pura maupun sanggah keluarga, umat Hindu memohon perlindungan serta kekuatan spiritual.",
  },
  {
    id: "tumpek-landep-apr",
    tanggal: "2026-04-18",
    nama: "Tumpek Landep",
    deskripsi:
      "Hari suci untuk menyucikan benda-benda berbahan logam seperti keris, kendaraan, dan peralatan kerja, sekaligus bermakna agar manusia memiliki pikiran yang tajam dan bijaksana.",
  },
  {
    id: "tumpek-uduh-mei",
    tanggal: "2026-05-23",
    nama: "Tumpek Uduh",
    deskripsi:
      "Disebut juga Tumpek Pengatag, dipersembahkan kepada tumbuh-tumbuhan sebagai ungkapan syukur atas hasil alam. Masyarakat menghaturkan sesajen di kebun, sawah, maupun pekarangan.",
  },
  {
    id: "galungan",
    tanggal: "2026-06-17",
    nama: "Hari Raya Galungan",
    deskripsi:
      "Salah satu perayaan terbesar umat Hindu Bali, melambangkan kemenangan Dharma melawan Adharma. Setiap rumah dihiasi penjor — momen bagus untuk melihat suasana desa berhias.",
  },
  {
    id: "umanis-galungan",
    tanggal: "2026-06-18",
    nama: "Umanis Galungan",
    deskripsi:
      "Diperingati sehari setelah Galungan. Masyarakat bersilaturahmi dengan keluarga maupun kerabat, serta mengunjungi tempat-tempat rekreasi sebagai bagian dari kebersamaan.",
  },
  {
    id: "kuningan",
    tanggal: "2026-06-27",
    nama: "Hari Raya Kuningan",
    deskripsi:
      "Penutup rangkaian Galungan. Umat Hindu melaksanakan persembahyangan sebagai penghormatan kepada leluhur. Persembahan khas berupa nasi kuning melambangkan kemakmuran dan keselamatan.",
  },
  {
    id: "purnama-kasa",
    tanggal: "2026-07-15",
    nama: "Purnama Sasih Kasa",
    deskripsi:
      "Hari suci yang diperingati setiap bulan purnama. Masyarakat melaksanakan persembahyangan di pura keluarga maupun pura umum sebagai ungkapan syukur dan permohonan kerahayuan.",
  },
  {
    id: "tumpek-krulut-agu",
    tanggal: "2026-08-01",
    nama: "Tumpek Krulut",
    deskripsi:
      "Hari suci yang mengajarkan pentingnya kasih sayang, keharmonisan, dan pelestarian seni budaya. Umat Hindu menghaturkan persembahan sebagai bentuk rasa syukur.",
  },
  {
    id: "tumpek-kandang-sep",
    tanggal: "2026-09-05",
    nama: "Tumpek Kandang",
    deskripsi:
      "Hari suci untuk menghormati seluruh hewan sebagai bagian dari ciptaan Tuhan, mencerminkan nilai keseimbangan antara manusia dan alam melalui doa serta persembahan.",
  },
  {
    id: "saraswati-okt",
    tanggal: "2026-10-31",
    nama: "Hari Raya Saraswati",
    deskripsi:
      "Penghormatan kepada Dewi Saraswati yang melambangkan ilmu pengetahuan, seni, dan kebijaksanaan. Umat Hindu menghaturkan sesajen pada buku, lontar, dan sarana belajar.",
  },
  {
    id: "pagerwesi-nov",
    tanggal: "2026-11-04",
    nama: "Hari Raya Pagerwesi",
    deskripsi:
      "Hari suci untuk memperkuat benteng spiritual dalam menjalani kehidupan. Umat Hindu memanjatkan doa agar diberikan keteguhan iman, kebijaksanaan, dan perlindungan.",
  },
  {
    id: "tumpek-landep-nov",
    tanggal: "2026-11-14",
    nama: "Tumpek Landep",
    deskripsi:
      "Momentum penyucian benda-benda berbahan logam sekaligus pengingat agar manusia senantiasa mempertajam pikiran dan menggunakan pengetahuan untuk tujuan yang baik.",
  },
  {
    id: "tumpek-uduh-des",
    tanggal: "2026-12-19",
    nama: "Tumpek Uduh (Pengatag)",
    deskripsi:
      "Hari suci yang dipersembahkan kepada tumbuh-tumbuhan sebagai bentuk penghormatan terhadap alam. Masyarakat menghaturkan sesajen di kebun maupun pekarangan sebagai ungkapan syukur atas hasil bumi.",
  },
];
