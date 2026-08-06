// Indonesian UI-chrome dictionary. Structured content (destinasi, desa,
// gastronomi, panduan, kalender, tim, lokasi) lives in /data + /translations
// instead — this file only holds page chrome: headers, labels, button text,
// aria-labels, and the handful of editorial paragraphs that were previously
// hardcoded directly inside page components.

export const id = {
  common: {
    bacaSelengkapnya: "Baca Selengkapnya →",
    lihatDetail: "Lihat Detail →",
    ruteKeLokasi: "Rute ke Lokasi",
    ctaBukaPetaKawasan: "Buka Peta Kawasan",
    ctaJelajahiDestinasi: "Jelajahi Destinasi",
    breadcrumbDestinasi: "Destinasi",
    desaLabel: {
      pelaga: "Pelaga",
      "belok-sidan": "Belok/Sidan",
    } as Record<string, string>,
  },

  nav: {
    items: [
      { label: "Destinasi", href: "/destinasi" },
      { label: "Budaya", href: "/budaya" },
      { label: "Gastronomi", href: "/gastronomi" },
      { label: "Panduan", href: "/panduan" },
      { label: "Peta", href: "/peta" },
    ],
    ariaBeranda: "Beranda Visit Belok Pelaga",
    ariaBukaMenu: "Buka menu",
    ariaTutupMenu: "Tutup menu",
    ariaSwitchLocale: (label: string) => `Ganti bahasa ke ${label}`,
  },

  footer: {
    jelajahi: "Jelajahi",
    duaDesa: "Dua Desa",
    quote:
      "Setiap tikungan menuju Petang menyimpan cerita sendiri. Inilah sebagian yang bisa Anda temukan di Pelaga dan Belok/Sidan.",
    lainnyaLabel: "Lainnya",
    tentangLabel: "Tentang KKN-PPM UGM 2026",
    pertanianLabel: "Pertanian & Agrowisata",
    wisataPlusLabel: "WISATA+",
    dibuatDalamRangka: "Dibuat dalam rangka",
    kknLabel: "KKN-PPM UGM 2026",
    addressLine: "Desa Pelaga & Desa Belok/Sidan, Kecamatan Petang, Kabupaten Badung, Bali",
    mdplSuffix: "mdpl",
  },

  home: {
    eyebrow: "Kecamatan Petang · Badung · Bali",
    h1Line1: "Dua Desa,",
    h1Line2: "Satu Perjalanan,",
    h1Line3: "Dataran Tinggi",
    paragraph: (pelagaNama: string, pelagaKomoditas: string, pelagaMdpl: number, belokSidanNama: string, belokSidanMdpl: number) =>
      `Dari kebun ${pelagaKomoditas} ${pelagaNama} di ${pelagaMdpl} mdpl, menyeberangi Jembatan Tukad Bangkung, hingga hamparan gumitir ${belokSidanNama} di ${belokSidanMdpl} mdpl, satu koridor dataran tinggi Badung yang masih jarang dijamah.`,
    ctaJelajahi: "Jelajahi Destinasi",
    ctaPeta: "Lihat Peta",
    statsCorridorLabel: "Koridor Dataran Tinggi",
    statsHeadline: (pelagaNama: string, belokSidanNama: string) =>
      `${pelagaNama} jadi gerbangnya, ${belokSidanNama} jadi puncaknya. Satu jalur berkelok naik dari kebun ke ladang bunga. Cukup satu hari untuk menjelajah keduanya.`,
    statSuffixMdpl: "mdpl",
    statSuffixKmDariDenpasar: "km dari Denpasar",
    statLabelKetinggian: (nama: string) => `Ketinggian ${nama}`,
    statSuffixDesaWisata: "Desa Wisata",
    statLabelKecamatanPetang: "Kecamatan Petang",
    featuredHeading: "Yang Paling Layak Disinggahi",
    duaWajahHeading: "Dua Wajah Dataran Tinggi",
    ketinggianLabel: "Ketinggian",
    dariUbudLabel: "Dari Ubud",
    jelajahiDesa: (nama: string) => `Jelajahi ${nama} →`,
    ctaHeading: "Koridor Ini Menunggu Dijelajahi",
    ctaParagraph: (count: number, pelagaNama: string, belokSidanNama: string, belokSidanMdpl: number) =>
      `Temukan ${count} destinasi di ${pelagaNama} dan ${belokSidanNama}: dari air terjun tersembunyi hingga ladang bunga di ketinggian ${belokSidanMdpl} mdpl.`,
    ctaButton: "Jelajahi Semua Destinasi",
  },

  destinasiIndex: {
    eyebrow: "Destinasi",
    h1: "Dari Air Terjun Hingga Ladang Bunga",
    intro:
      "Destinasi tersebar di dua desa dataran tinggi Kecamatan Petang, mulai dari air terjun tersembunyi dan pura tertinggi di Bali, hingga kebun kopi dan hamparan bunga gumitir.",
    jelajahiDesa: (nama: string) => `Jelajahi ${nama}`,
    lihatSemuaDestinasi: (nama: string) => `Lihat Semua Destinasi ${nama} →`,
    lihatDestinasiLainnya: (nama: string) => `Lihat Destinasi Lainnya di ${nama}`,
    ctaHeading: "Susun Rute Kunjunganmu di Peta",
    ctaParagraph:
      "Lihat sebaran seluruh destinasi, kuliner, dan tempat menginap dalam satu peta kawasan Pelaga dan Belok/Sidan.",
  },

  destinasiDesaIndex: {
    h1: (nama: string) => `Destinasi Wisata ${nama}`,
    lihatProfilDesa: (nama: string) => `Lihat Profil Desa ${nama} →`,
    palingLayakDisinggahi: "Paling Layak Disinggahi",
    destinasiKategori: (kategori: string) => `Destinasi ${kategori}`,
    lanjutkanKe: (nama: string) => `Lanjutkan ke ${nama}`,
  },

  destinasiDetail: {
    labelJamBuka: "Jam Buka",
    labelTiketMasuk: "Tiket Masuk",
    labelDesa: "Desa",
    kenapaKesiniLabel: "Kenapa Kesini",
    headingHighlight: (nama: string) => `Yang Bikin ${nama} Layak Disinggahi`,
    tipsBerkunjungLabel: "Tips Berkunjung",
    tipsKosong:
      "Belum ada tips khusus untuk destinasi ini. Konfirmasi kondisi terkini ke warga atau pengelola setempat sebelum berangkat.",
    lokasiLabel: "Lokasi",
    lokasiDeskripsi: (nama: string, desaNama: string) =>
      `${nama} berada di Desa ${desaNama}, Kecamatan Petang, Kabupaten Badung, Bali.`,
    ruteButton: "Buka Rute di Google Maps",
    petaButton: "Lihat Peta Kawasan",
    tanyaJawabLabel: "Tanya Jawab",
    pertanyaanUmum: "Pertanyaan yang Sering Muncul",
    selengkapnyaLabel: "Selengkapnya",
    destinasiLainDi: (desaNama: string) => `Destinasi Lain di ${desaNama}`,
    profilDesaLink: (desaNama: string) => `Profil Desa ${desaNama} →`,
    satuSatunya: "Ini satu-satunya destinasi yang tercatat untuk desa ini saat ini.",
    lihatSemuaDestinasi: (desaNama: string) => `Lihat Semua Destinasi ${desaNama}`,
  },

  desaProfile: {
    eyebrow: "Kecamatan Petang · Badung · Bali",
    ceritaLabel: "Cerita",
    statSuffixMdpl: "mdpl",
    statSuffixKmDariDenpasar: "km dari Denpasar",
    statSuffixKmDariUbud: "km dari Ubud",
    statLabelJarakTempuh: "Jarak Tempuh",
    statSuffixDestinasiWisata: "Destinasi Wisata",
    destinasiUnggulanLabel: "Destinasi Unggulan",
    yangWajibDisinggahi: (nama: string) => `Yang Wajib Disinggahi di ${nama}`,
    selengkapnyaLabel: "Selengkapnya",
    destinasiLainnya: (nama: string) => `Destinasi Lainnya di ${nama}`,
    kulinerMenginapLabel: "Kuliner & Menginap",
    setelahMenjelajah: "Setelah Menjelajah, Ke Mana?",
    restoCafeWarung: (n: number) => `${n} Resto, Cafe & Warung`,
    cariKuliner: "Cari kuliner khas di Gastronomi →",
    tempatMenginap: (n: number) => `${n} Tempat Menginap`,
    mulaiHarga: (harga: string) => `mulai ${harga}`,
    lanjutkanKe: (nama: string) => `Lanjutkan ke ${nama}`,
  },

  gastronomi: {
    eyebrow: "Gastronomi",
    h1: "Rasa dari Dapur Dataran Tinggi",
    intro: (count: number) =>
      `${count} hidangan dan jajanan tradisional dari Pelaga dan Belok/Sidan: dari olahan ayam dan ikan berbumbu base genep di warung-warung warga, hingga jajanan pasar manis yang masih dijual pagi hari.`,
    hidanganUtamaLabel: "Hidangan Utama",
    hidanganUtamaHeading: "Menu Utama Khas Petang",
    jajananLabel: "Jajanan Tradisional",
    jajananHeading: "Camilan Manis Pasar Pagi",
    ditemukanDi: "Ditemukan di",
    ctaHeading: "Cari Warung & Kedainya di Peta",
    ctaParagraph:
      "Sebagian besar hidangan ini ada di warung dan rumah makan warga. Lihat lokasinya langsung di peta kawasan Pelaga dan Belok/Sidan.",
  },

  panduan: {
    ruteMenujuKesini: "Rute Menuju Kesini",
    ruteMenujuKesiniCaption: "Tiga jalur, satu tujuan — detail lengkapnya ada di bawah.",
    sampaiTujuanNama: "Pelaga & Belok/Sidan",
    sampaiTujuanLabel: "Sampai Tujuan",
    eyebrow: "Panduan",
    h1: "Rencanakan Perjalananmu",
    intro:
      "Cara menuju Pelaga dan Belok/Sidan, ragam aktivitas yang bisa dijalani, tips lapangan, hingga contoh itinerary siap pakai, supaya perjalananmu ke dataran tinggi Petang lebih mudah direncanakan.",
    aksesibilitasLabel: "Aksesibilitas",
    aksesibilitasHeading: "Cara Menuju Kesini",
    aksesibilitasIntro:
      "Desa Pelaga dan Belok/Sidan terhubung lewat jaringan jalan kabupaten dan provinsi, bisa diakses dengan kendaraan pribadi maupun kendaraan pariwisata dari tiga titik masuk utama Bali.",
    ragamPengalamanLabel: "Ragam Pengalaman",
    aktivitasHeading: "Aktivitas Lintas Desa",
    aktivitasIntro:
      "Empat cara menjelajah yang menyatukan beberapa destinasi sekaligus. Pilih sesuai stamina dan minat, atau gabungkan beberapa dalam satu perjalanan.",
    tipsTrikLabel: "Tips & Trik",
    tipsTrikHeading: "Sebelum Berangkat",
    kalenderLabel: "Kalender Acara",
    kalenderHeading: (tahun: number) => `Hari Suci & Perayaan ${tahun}`,
    kalenderIntro:
      "Kalender upacara dan hari raya umat Hindu Bali sepanjang tahun, supaya kunjunganmu ke Pelaga dan Belok/Sidan bisa disesuaikan dengan ritme kehidupan masyarakat setempat.",
    polaPerjalananLabel: "Pola Perjalanan",
    itineraryHeading: "Contoh Itinerary",
    itineraryIntro:
      "Tiga rute siap pakai dari guidebook NEWA Tourism (Nature, Education, Wellness, Adventure), tinggal ikuti atau sesuaikan dengan waktu yang kamu punya.",
    persiapanLabel: "Persiapan",
    barangBawaanHeading: "Barang Bawaan & Konektivitas",
    sinyalWifiHeading: "Sinyal & Wi-Fi",
    ctaHeading: "Siap Menyusun Rencanamu Sendiri?",
    ctaParagraph:
      "Lihat semua titik di peta kawasan, jelajahi detail tiap destinasi, atau cari kuliner khas yang wajib dicoba di perjalananmu.",
    ctaCariKuliner: "Cari Kuliner",
    unduhLabel: "Unduh",
    unduhHeading: "Bawa Panduan Lengkapnya",
    unduhParagraph:
      'Unduh guidebook "Jelajah Belok/Sidan & Pelaga" dalam format PDF untuk dibaca kapan saja, termasuk saat sinyal sedang tidak stabil di perjalanan.',
    unduhButton: "Unduh Guidebook",
  },

  tentang: {
    eyebrow: "Tentang Kami",
    h1: "Dibuat oleh Mahasiswa, untuk Desa",
    introBefore:
      "visitbelokpelaga.com lahir dari KKN-PPM UGM Periode II Tahun 2026, program pengabdian masyarakat Universitas Gadjah Mada yang menempatkan mahasiswa lintas program studi di Desa Pelaga dan Desa Belok/Sidan, Kecamatan Petang, Kabupaten Badung, Bali, selama satu periode penuh. Di lapangan, unit ini dikenal sebagai",
    unitHighlight: "Belok ke Pelaga",
    sponsorLabel: "Dukungan",
    sponsorHeading: "Terima Kasih atas Dukungannya",
    sponsorParagraph:
      "Program kerja unit ini tidak akan berjalan tanpa dukungan dari berbagai pihak — mulai dari sponsor, mitra, hingga instansi yang percaya pada apa yang kami kerjakan di Pelaga dan Belok/Sidan. Terima kasih banyak atas segala bentuk supportnya.",
    kontributorLabel: "Kontributor Website",
    kontributorHeading: "Yang Membangun Website Ini",
    kontributorIntro: (jumlahKontributor: number, jumlahTotal: number) =>
      `${jumlahKontributor} dari ${jumlahTotal} mahasiswa unit ini punya program kerja atau peran konsultasi yang secara langsung membentuk visitbelokpelaga.com: dari riset konten, desain, hingga pengembangan teknisnya.`,
    satuUnitLabel: "Satu Unit, Satu Tujuan",
    pendukungHeading: "Seluruh Tim Belok ke Pelaga KKN-PPM UGM Periode II 2026",
    pendukungIntro: (jumlahKontributor: number, jumlahPendukung: number) =>
      `Di luar ${jumlahKontributor} nama di atas, ada ${jumlahPendukung} mahasiswa lain yang menjalankan puluhan program kerja lintas bidang di Pelaga dan Belok/Sidan: dari Saintek, Medika, Agro, hingga Soshum. Merekalah yang membuat desa-desa ini benar-benar hidup di lapangan, jauh sebelum website ini ada untuk menceritakannya.`,
    programHeading: "KKN-PPM UGM Periode II 2026",
    programParagraphBefore:
      "KKN-PPM (Kuliah Kerja Nyata–Pembelajaran Pemberdayaan Masyarakat) adalah program pengabdian masyarakat wajib bagi mahasiswa S1 Universitas Gadjah Mada. Pada Periode II Tahun 2026, unit ini ditempatkan di Desa Pelaga dan Desa Belok/Sidan, dua desa yang saling terhubung lewat Jembatan Tukad Bangkung, dan menjadi fokus program selama satu periode KKN penuh. Di lapangan dan di dunia maya, unit ini dikenal sebagai",
    instagramLabel: "belokkepelaga di Instagram",
    jelajahiPelaga: "Jelajahi Pelaga",
    jelajahiBelokSidan: "Jelajahi Belok/Sidan",
  },

  peta: {
    label: "Peta Kawasan",
    h1: "Satu Peta, Dua Desa",
    intro:
      "Semua tempat wisata, resto & cafe, dan tempat menginap di Desa Pelaga dan Belok/Sidan dalam satu peta. Klik pin atau daftar di samping untuk detail lokasi, lalu buka rute langsung ke Google Maps.",
  },

  budaya: {
    eyebrow: "Budaya",
    h1: "Yang Diwariskan Turun-Temurun",
    intro:
      "Budaya di Pelaga dan Belok/Sidan hidup lewat cerita yang diwariskan turun-temurun: mitos asal-usul di balik pura-pura suci, upacara yang berulang tiap purnama dan tilem, dan sastra lisan yang belum semuanya tertulis.",
    heroCta: "Mulai Menyusuri",
    jejakSuciLabel: "Jejak Suci",
    jejakSuciHeading: "Menyusuri Jejak Suci Tanah Pelaga",
    unduhDokumenLabel: "Unduh Dokumen Lengkap",
    videoLabel: "Video Etnografi",
    segeraHadirLabel: "Segera Hadir",
    segeraHadirHeading: "Program Budaya yang Sedang Disiapkan",
    segeraHadirBadge: "Segera Hadir",
    segeraHadirPenanggungJawabLabel: "Penanggung Jawab",
    ctaHeading: "Rasakan Langsung di Pelaga dan Belok/Sidan",
    ctaParagraph:
      "Lihat kalender hari suci dan perayaan sepanjang tahun di Panduan, jelajahi destinasi budaya di kawasan ini, atau baca pengetahuan petani jeruk di balik kebun-kebun agrowisatanya.",
    ctaLihatKalenderAcara: "Lihat Kalender Acara",
    ctaLihatPertanian: "Lihat Pengetahuan Kebun",
  },

  pertanian: {
    eyebrow: "Pertanian & Agrowisata",
    h1: "Cerita di Balik Kebun yang Anda Kunjungi",
    intro:
      "Jeruk, durian, asparagus, dan kopi bukan cuma oleh-oleh atau pemandangan kebun di rute agrowisata Pelaga dan Belok/Sidan. Di baliknya ada pengetahuan petani yang diwariskan turun-temurun, dan praktik menjaga tanaman yang terus berkembang dari musim ke musim.",
    heroCta: "Baca Kearifan Petani",
    heroKomoditasLabel: "Empat Komoditas Utama",
    kearifanLabel: "Kearifan Lokal",
    kearifanHeading: "Cerita dari Kebun Jeruk Pelaga",
    kearifanIntroText:
      "Bukan resep pertanian dari penyuluhan dinas, melainkan pengetahuan lisan yang diamati dan diwariskan petani sendiri, dari kebun ke kebun, musim ke musim: salah satu bentuk warisan budaya yang paling jarang tertulis.",
    narasumberLabel: "Narasumber",
    unduhDokumenLabel: "Unduh Dokumen Lengkap",
    kalenderLabel: "Kalender Musim",
    kalenderHeading: "Indikator Rawan Lalat Buah",
    kalenderIntro:
      "Dibaca seperti petani membacanya, bukan dari data cuaca, tapi dari pola berbunga, buah muda, dan panen yang mereka amati sendiri tahun demi tahun.",
    kalenderCatatanLabel: "Catatan Metode",
    kebunSehatLabel: "Pengetahuan & Praktik Kebun",
    kebunSehatHeading: "Lapisan Baru dari Kearifan yang Sama",
    kebunSehatIntro:
      "Membaca gejala dari warna daun dan bertukar cerita antar kebun adalah satu lapis pengetahuan. Petani di Pelaga dan Belok/Sidan kini juga merangkul lapis lain, Pengendalian Hama Terpadu (PHT), metode yang lebih terstruktur untuk menjaga jeruk, durian, asparagus, dan kopi, empat komoditas yang sama-sama membentuk identitas kawasan ini. Bukan pengganti kearifan lisan, melainkan lapisan baru dari cerita yang sama tentang bagaimana warga terus belajar merawat tanah yang mereka tinggali.",
    kebunSehatJumlahMasalah: (n: number) => `${n} penyakit/hama dibahas`,
    prinsipPHTHeading: "Enam Prinsip Pengendalian Hama Terpadu",
    unduhLabel: "Unduh",
    unduhHeading: "Bawa Panduan Kebun Sehat",
    unduhParagraph:
      "Unduh panduan visual lengkap Kebun Sehat dalam format PDF: gejala, pencegahan, dan cara mengatasi penyakit serta hama untuk tiap komoditas.",
    unduhButton: "Unduh Panduan Kebun Sehat",
    ctaHeading: "Lihat Langsung di Kebun Agrowisata",
    ctaParagraph:
      "Kunjungi Agro Farming & Cultural Hub untuk melihat langsung kebun jeruk, kopi, dan asparagus yang jadi bagian dari cerita ini, atau jelajahi jejak suci dan ritual budaya lain di kawasan ini.",
    ctaKunjungiAgro: "Kunjungi Agro Farming & Cultural Hub",
    ctaLihatBudaya: "Jelajahi Jejak Suci",
  },

  wisataPlus: {
    eyebrow: "WISATA+",
    h1: "Bantu Kami Memahami Pengalaman Anda",
    programLabel: "Tentang Program",
    hasilLabel: "Hasil Survei",
    hasilHeading: "Kepuasan Wisatawan dalam Angka",
    hasilIntro: (jumlahResponden: number, periode: string) =>
      `Berdasarkan ${jumlahResponden} wisatawan yang disurvei pada ${periode}, skala kepuasan 1–5.`,
    csiLabel: "Customer Satisfaction Index",
    csiRataRataLabel: "Rata-rata seluruh aspek",
    skorPerAspekHeading: "Skor per Aspek",
    metodologiLabel: "Catatan Metodologi",
    skorKategoriHeading: "Skala Rata-rata Skor",
    csiKategoriHeading: "Skala Customer Satisfaction Index",
    skorMaksLabel: "dari 5",
    evaluasiLabel: "Evaluasi Wisatawan",
    disukaiHeading: "Yang Paling Disukai",
    ditingkatkanHeading: "Perlu Ditingkatkan",
    insightLabel: "Insight",
    insightHeading: "Simpulan Sementara",
    formLabel: "Isi Survei",
    formHeading: "Sudah Berkunjung ke Pelaga atau Belok/Sidan?",
    formParagraph:
      "Ceritakan pengalaman Anda lewat survei singkat. Masukan Anda membantu desa wisata ini terus berkembang.",
    formButton: "Isi Survei Sekarang",
    ctaHeading: "Jelajahi Lebih Jauh Pelaga dan Belok/Sidan",
    ctaParagraph: "Lihat destinasi dan peta kawasan untuk merencanakan kunjungan Anda.",
  },

  notFound: {
    title: "Halaman Tidak Ditemukan",
    description:
      "Halaman yang dicari tidak ditemukan. Kembali ke beranda atau jelajahi destinasi wisata Desa Pelaga dan Belok/Sidan.",
    label: "Halaman Tidak Ditemukan",
    h1: "Jalur Ini Belum Ada di Peta Kami",
    paragraph:
      "Halaman yang Anda cari tidak ditemukan. Mungkin tautannya sudah berubah, atau alamatnya keliru ketik. Mari kembali ke jalur yang benar.",
    ctaBeranda: "Kembali ke Beranda",
    quickLinks: [
      { href: "/destinasi", label: "Destinasi" },
      { href: "/desa/pelaga", label: "Desa Pelaga" },
      { href: "/desa/belok-sidan", label: "Desa Belok/Sidan" },
      { href: "/peta", label: "Peta Kawasan" },
    ],
    quickLinksAria: "Tautan cepat",
  },

  kalenderAcara: {
    acaraTerdekat: "Acara Terdekat",
    ariaBulanSebelumnya: "Bulan sebelumnya",
    ariaBulanBerikutnya: "Bulan berikutnya",
    legenda: "Tanggal bertanda emas menandakan hari suci atau perayaan — klik untuk detail",
    ariaTutup: "Tutup",
    ariaDialogAcara: (tanggal: string) => `Acara pada ${tanggal}`,
  },

  petaExplorer: {
    semuaLokasi: "Semua Lokasi",
    semuaKategori: "Semua Kategori",
    semuaFasilitas: "Semua Fasilitas",
    menampilkan: (n: number, total: number) => `Menampilkan ${n} dari ${total} lokasi`,
    tidakAdaLokasi: "Tidak ada lokasi untuk filter ini.",
  },
};

export type Dictionary = typeof id;
