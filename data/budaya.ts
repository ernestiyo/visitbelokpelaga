// Konten /budaya. Sumber utama:
// - PARIWISASTRA ("Menyusuri Jejak Suci & Cerita dari Tanah Pelaga"), riset
//   etnografi & folklor Dahayu Sasmita Dharma (Antropologi Budaya) atas empat
//   pura/situs suci di Pelaga.
// - Video etnografi upacara Tilem & Purnama (YouTube, Tim KKN-PPM UGM BelokKePelaga 2026)
// - "Membaca Penyakit Tanaman: Cerita dari Kebun Jeruk Pelaga" + "Kalender Musim:
//   Indikator Rawan Lalat Buah", riset penyakit tanaman jeruk oleh Dahayu Sasmita
//   Dharma — wawancara dengan Pak I Wayan Debot (Kepala Dusun Bukian) dan Pak
//   Gunaba, petani jeruk Pelaga. Program terpisah dari PARIWISASTRA.
// Satu program budaya lain (Sidan-Scrolling) belum berjalan — lihat
// programMendatangList, ditandai "Segera Hadir" di halaman.
//
// "Sosialisasi Proteksi Tanaman Perkebunan" (Kebun Sehat, Bamma Agasta Fazli
// Fayazzaim) dan WISATA+ (Reyson Simbolon) sengaja TIDAK dimasukkan ke halaman
// ini — keduanya proker asli unit ini, tapi bukan konten budaya (PHT adalah
// panduan teknis pertanian, WISATA+ adalah alat analitik kepuasan wisatawan).
// Keduanya sudah dikreditkan di /tentang lewat kontribusiWebsite masing-masing
// di data/tim.ts.

// --- Jejak Suci: empat pura/situs suci di Pelaga ---

export interface JejakSuci {
  id: string;
  nama: string;
  judul: string;
  paragraf: string[];
  /** Slug destinasi terkait di /data/destinasi.ts, jika sudah terdokumentasi di sana */
  destinasiSlug?: string;
}

export const jejakSuciIntro: string[] = [
  "Di Desa Pelaga, kesucian tidak berdiam di satu tempat saja. Ia menyebar — dari puncak gunung yang hanya bisa dicapai dengan napas terengah, turun ke lembah tempat air mengalir dari celah tebing sejak sebelum ada yang mengingatnya, hingga ke dasar air terjun yang kini lebih sering menyapa kamera turis ketimbang doa.",
  "Tim riset budaya unit ini menyusuri empat titik itu, bukan sebagai pengamat dari luar, melainkan sebagai orang-orang yang sempat singgah, bertanya, dan mendengarkan — mitologi kuno yang bersanding dengan tiket masuk, lingga megalitikum yang berbagi ruang dengan foto prewedding, kepercayaan leluhur yang terus dijaga generasi demi generasi meski dunia di sekitarnya berubah begitu cepat.",
];

export const jejakSuciList: JejakSuci[] = [
  {
    id: "pura-pucak-mangu",
    nama: "Pura Pucak Mangu",
    judul: "Tempat Kekalahan Menjadi Titik Bangkit",
    paragraf: [
      "Untuk sampai ke pura ini, pengunjung harus mendaki hutan tropis di puncak Gunung Catur (2.096 mdpl) melalui empat pos, dua pos terakhir menuntut kehati-hatian ekstra. Namanya jarang muncul di peta umum Bali, tapi tercatat dalam Lontar Babad Mengwi sebagai tempat leluhur Raja Mengwi, I Gusti Agung Putu, bertapa setelah kalah perang dan ditawan — dari titik itu ia bangkit, memperoleh kesaktian yang menjadi fondasi Kerajaan Mengwi.",
      "Namun sejarahnya jauh lebih tua dari kisah kerajaan itu: sebuah batu lingga dari zaman Megalitikum ditemukan di halaman utama pura, jauh sebelum pengaruh Hindu masuk ke Bali — situs pra-Hindu yang kemudian dirangkul ke dalam narasi Hindu-Bali, bukan dihapus. Kini Pura Pucak Mangu berstatus salah satu Sad Kahyangan Jagat sekaligus Catur Loka Pala, dan mulai dilirik sebagai destinasi trekking.",
    ],
    destinasiSlug: "pura-puncak-mangu",
  },
  {
    id: "pura-luhur-pucak-gegelang",
    nama: "Pura Luhur Pucak Gegelang",
    judul: "Kutukan yang Menjadi Nama Sebuah Desa",
    paragraf: [
      "Menurut naskah yang beredar di kalangan warga, Bhatara Ciwa pernah hendak menciptakan gunung di titik ini, sebelum niat itu diurungkan oleh Bhatara Guru. Dari pembatalan itulah lahir nama “Nungnung” — dari bahasa Jawa Kuno yang berarti “batal” — sekaligus perintah untuk mendirikan pura pemujaan Wisnu-Brahma di tempat yang sama.",
      "Seperti Pucak Mangu, pura ini juga diyakini peninggalan Megalitikum dan berstatus Kahyangan Jagat, diempon oleh empat desa adat sekaligus. April 2023, rangkaian Karya Ngenteg Linggih dan Mapadudusan Agung yang sempat berhenti sekitar 50 tahun akhirnya dihidupkan kembali, dipuput tiga sulinggih dari tiga griya berbeda.",
    ],
  },
  {
    id: "pura-penataran-agung-bukian",
    nama: "Pura Penataran Agung Bukian",
    judul: "Air yang Lebih Tua dari Puranya",
    paragraf: [
      "Di lembah sekitar 25 km dari pusat Kota Mangupura, kompleks ini menyatukan Pura Penataran Agung sebagai pura induk dan Petirtaan Ciwa Gangga di sisi timurnya. Warga percaya mata air di sana sudah mengalir sebelum puranya berdiri — konon dibentuk oleh cakar Kebo Iwo, tokoh legendaris dari Bedahulu, mengalir lewat sebelas titik air.",
      "Ada satu pantangan yang tak seorang pun berani melanggarnya: anak-anak lingsir dan istri dilarang memasuki areal petirtaan, hanya sekar teruna dan tukang banten yang diperbolehkan. Pemangku pura sendiri mengalami sakit keras delapan bulan sebelum “dipanggil” meneruskan tugas ayahnya di sana. Kini, tempat ini juga terbuka sebagai lokasi melukat bagi siapa pun, termasuk yang bukan beragama Hindu, di area luar kawasan suci.",
    ],
  },
  {
    id: "air-terjun-nungnung",
    nama: "Air Terjun Nungnung",
    judul: "Pertemuan yang Sakral dan yang Ramai",
    paragraf: [
      "Berbeda dari tiga titik sebelumnya, Air Terjun Nungnung kini jauh lebih riuh oleh suara pengunjung ketimbang mantra. Untuk mencapai dasarnya, pengunjung menuruni 480 anak tangga — 10-15 menit bagi turis asing, 15-20 menit bagi turis lokal — dan pada pagi hari, air terjun ini kerap menampilkan pelangi kecil, detail yang tak tercatat di brosur mana pun tapi diwariskan dari mulut ke mulut warga sekitar.",
      "Tempat yang dulu punya pura dan odalan sendiri ini kini fungsi spiritualnya nyaris sepenuhnya digantikan fungsi rekreasi — didominasi wisatawan asing, terutama dari Spanyol dan Rusia. Di baliknya ada ketegangan ekonomi lokal: harga tiket yang belum naik membuat pemandu wisata tak kebagian bagi hasil, sesuatu yang menurut penjaga loket ikut menekan jumlah kunjungan.",
    ],
    destinasiSlug: "air-terjun-nungnung",
  },
];

export const jejakSuciPenutup: string =
  "Yang sakral dan yang duniawi di Pelaga tidak pernah benar-benar terpisah. Di Pucak Mangu, lingga megalitikum berbagi puncak gunung dengan pendaki. Di Pucak Gegelang, ritual besar yang sempat berhenti setengah abad kembali dihidupkan. Di Bukian, pantangan lama tentang siapa yang boleh menyentuh mata air suci masih dijaga ketat. Di Nungnung, fungsi spiritual nyaris sepenuhnya digantikan fungsi rekreasi. Pelaga adalah desa yang terus bernegosiasi dengan waktunya sendiri — menjaga apa yang perlu dijaga, membuka diri pada apa yang perlu dibuka.";

export const pariwisastraKredit = "Dahayu Sasmita Dharma, Antropologi Budaya — PARIWISASTRA";

export interface VideoEtnografi {
  youtubeId: string;
  judul: string;
  paragraf: string[];
  kredit: string;
}

export const videoEtnografi: VideoEtnografi = {
  youtubeId: "aTDYU4c1OEU",
  judul: "Napas Tradisi Bali",
  paragraf: [
    "Video etnografi ini menampilkan kekayaan budaya Bali melalui pelaksanaan upacara Tilem dan Purnama di Desa Adat Bukian. Kedua upacara ini merupakan bagian penting dalam kehidupan spiritual masyarakat Hindu Bali, yang mencerminkan keharmonisan antara manusia, alam, dan Tuhan (Tri Hita Karana).",
    "Melalui dokumentasi visual dan wawancara dengan masyarakat setempat, video ini memperlihatkan makna, proses, serta nilai-nilai yang terkandung dalam setiap rangkaian upacara. Tidak hanya sebagai tradisi, tetapi juga sebagai identitas budaya yang terus dijaga dan diwariskan dari generasi ke generasi.",
  ],
  kredit: "Tim KKN-PPM UGM BelokKePelaga 2026",
};

// --- Kearifan Lokal Petani Jeruk ---

export interface KearifanLokalBagian {
  id: string;
  judul: string;
  paragraf: string[];
  sorotan?: string;
}

export const kearifanLokalIntro: string[] = [
  "Kebun jeruk di Pelaga mungkin cuma terlihat seperti hamparan hijau di lereng bukit. Tapi bagi petani yang setiap hari turun ke kebun, tanaman jeruk itu “berbicara” — lewat warna daun yang berubah, buah yang tiba-tiba rontok, atau batang yang mulai membusuk.",
  "Selama beberapa minggu, tim riset budaya unit ini menyusuri kebun-kebun jeruk di Pelaga dan berbincang dengan para petani untuk mendokumentasikan sesuatu yang jarang ditulis: pengetahuan yang mereka kumpulkan sendiri dari pengalaman turun-temurun, bukan dari buku atau penyuluhan dinas.",
];

export const kearifanLokalBagianList: KearifanLokalBagian[] = [
  {
    id: "ketika-jeruk-sakit",
    judul: "Ketika Jeruk Mulai “Sakit”",
    paragraf: [
      "Bagi petani, penyakit pada jeruk bukan konsep medis, melainkan sesuatu yang dikenali dari perubahan yang kasat mata. Pak Kadus Wayan Debot punya istilahnya sendiri untuk daun yang tidak sehat: warnanya kuning, tapi kuning yang “tidak mulus” — masih ada campuran hijau yang tidak rata. Ada juga hama yang oleh warga setempat disebut “pipi”, yang sebenarnya adalah kepik daun.",
      "Kosakata seperti ini penting karena ia adalah hasil pengamatan bertahun-tahun terhadap kebun yang sama. Diagnosis dimulai dari bagian tanaman yang paling dulu menunjukkan gejala — biasanya daun atau bunga — sebelum menyebar ke bagian lain. Musuh yang paling sering disebut oleh kedua petani, tanpa diminta, adalah lalat buah.",
    ],
    sorotan:
      "“Pipi” — istilah warga setempat untuk kepik daun, salah satu kosakata lokal yang lahir dari bertahun-tahun mengamati kebun yang sama.",
  },
  {
    id: "satu-hama-dua-cerita",
    judul: "Satu Hama, Dua Cerita",
    paragraf: [
      "Ketika ditanya kapan lalat buah datang, Pak Kadus dan Pak Gunaba tidak sepenuhnya sepakat. Pak Kadus meyakini lalat buah muncul menjelang musim kemarau, sekitar Maret hingga Agustus, bertepatan dengan masa berbunga — dan menurutnya, cuaca tidak terlalu berpengaruh. Pak Gunaba justru mengaitkan kemunculannya dengan musim hujan, ketika bunga mulai rontok dan buah muda mulai terbentuk seukuran bola bekel.",
      "Perbedaan ini bukan berarti salah satu keliru. Justru di sinilah pengetahuan lokal menunjukkan wajah aslinya: tidak seragam, dibangun dari pengamatan masing-masing kebun, dan terus disesuaikan dari musim ke musim. Yang konsisten dari keduanya, risiko meningkat di sekitar masa berbunga hingga buah muda terbentuk — siapa pun yang mengalaminya lebih dulu mengaitkannya dengan cuaca yang sedang berlangsung saat itu.",
    ],
    sorotan:
      "Pengetahuan lokal tidak seragam — ia dibangun dari pengamatan tiap kebun, bukan satu aturan yang berlaku sama untuk semua petani.",
  },
  {
    id: "obat-pabrikan-racikan-sendiri",
    judul: "Antara Obat Pabrikan dan Racikan Sendiri",
    paragraf: [
      "Ketika tanaman sakit, tidak semua petani punya akses yang sama terhadap penanganan. Pak Kadus menyemprot dengan obat bernama Risotin, meski ia mengakui hama itu hilang lalu datang lagi dalam tiga hari. Pak Gunaba mengaku jarang menggunakan obat karena mahal — ketika terpaksa, ia mencampur sendiri hingga tiga botol obat berbeda, praktik yang oleh warga disebut “ngoplos”, tanpa ia sendiri ingat betul dari mana ia mempelajarinya.",
      "Biaya penanganan pun tidak kecil. Menyemprot 500 pohon sekali jalan bisa menghabiskan sekitar Rp500.000, dan perlu dilakukan rutin — dua kali seminggu di musim kemarau, berkurang jadi sebulan sekali saat musim hujan tiba. Di luar bahan kimia, ada juga praktik yang lebih tua: buah yang sudah membusuk dibiarkan saja, menjadi pupuk alami bagi tanah kebun.",
    ],
  },
  {
    id: "panen-bertemu-pasar",
    judul: "Ketika Panen Bertemu Pasar",
    paragraf: [
      "Banyak keputusan yang tampak seperti keputusan “kesehatan tanaman” sebenarnya juga keputusan ekonomi. Pak Kadus menyebut, jeruk sering dipanen lebih awal sebelum sempat rontok atau busuk, karena tengkulak dari Pelaga dan desa tetangga sudah menunggu. Pak Gunaba menambahkan, harga jeruk bisa naik jika panen ditahan sedikit lebih lambat — tapi risikonya, semakin lama menunggu, semakin besar peluang buah rusak duluan oleh hama.",
      "Ironisnya, harga jeruk justru sering anjlok tepat ketika panen raya tiba. Saat pasokan melimpah, harga jual malah menurun. Bagi petani, hal ini menjadi kendala yang sama nyatanya dengan serangan penyakit itu sendiri.",
    ],
  },
];

export const kearifanLokalPenutup: string =
  "Dari percakapan-percakapan ini, satu hal terlihat jelas: pengetahuan petani jeruk di Pelaga bukan sesuatu yang statis. Ia terus disesuaikan dengan cuaca yang berubah, harga obat yang makin mahal, dan pasar yang naik-turun. Mendokumentasikan pengetahuan ini adalah cara mereka merawat ingatan kolektif desa tentang bagaimana bertahan bersama tanaman yang mereka rawat.";

export const kearifanLokalNarasumber: string[] = [
  "I Wayan Debot, Kepala Dusun Bukian",
  "Gunaba, petani jeruk Pelaga",
];

export const kearifanLokalKredit =
  "Dahayu Sasmita Dharma, Antropologi Budaya — Riset Penyakit Tanaman Jeruk";

// --- Kalender Musim: Indikator Rawan Lalat Buah ---

export type StatusMusimJeruk = "siaga-tinggi" | "waspada" | "musim-panen";

export interface BulanMusimJeruk {
  /** Index bulan, 0 = Januari */
  bulan: number;
  status: StatusMusimJeruk;
}

// Sumber: gabungan pengamatan Pak Kadus (Mar-Ags, menjelang kemarau) dan Pak
// Gunaba (Nov-Feb, musim hujan) — lihat kearifanLokalBagianList
// "satu-hama-dua-cerita". Maret satu-satunya bulan yang disebut berisiko oleh
// keduanya, karena itu satu-satunya bulan berstatus "siaga-tinggi".
export const kalenderMusimJeruk: BulanMusimJeruk[] = [
  { bulan: 0, status: "waspada" },
  { bulan: 1, status: "waspada" },
  { bulan: 2, status: "siaga-tinggi" },
  { bulan: 3, status: "waspada" },
  { bulan: 4, status: "waspada" },
  { bulan: 5, status: "waspada" },
  { bulan: 6, status: "waspada" },
  { bulan: 7, status: "musim-panen" },
  { bulan: 8, status: "musim-panen" },
  { bulan: 9, status: "musim-panen" },
  { bulan: 10, status: "waspada" },
  { bulan: 11, status: "waspada" },
];

export const statusMusimDeskripsi: Record<StatusMusimJeruk, string> = {
  "siaga-tinggi":
    "Bulan yang disebut berisiko oleh kedua petani — waktunya periksa kebun lebih sering.",
  waspada:
    "Disebut berisiko oleh salah satu petani — pantau bunga dan buah muda secara berkala.",
  "musim-panen":
    "Fokus menjaga buah matang dari kerusakan, sambil tetap waspada hama.",
};

export const titikTemuDuaPetani: string =
  "Maret adalah satu-satunya bulan yang disebut berisiko oleh Pak Kadus maupun Pak Gunaba — periksa daun dan bunga lebih sering di bulan ini.";

export const catatanMetodeKalenderMusim: string[] = [
  "Pak Kadus menyebut lalat buah datang menjelang kemarau (Maret–Agustus, saat berbunga) dan tidak muncul di musim hujan. Pak Gunaba justru mengaitkannya dengan musim hujan, saat bunga rontok dan buah muda mulai terbentuk, dengan panen di Agustus–Oktober.",
  "Kalender ini menampilkan kedua versi apa adanya — perbedaan ini sendiri adalah temuan penting: pengetahuan lokal terbentuk dari pengamatan tiap kebun, bukan aturan tunggal yang berlaku sama untuk semua petani.",
];

// --- Segera Hadir ---

export interface ProgramMendatang {
  id: string;
  judul: string;
  deskripsi: string;
  penanggungJawab: string;
}

export const programMendatangList: ProgramMendatang[] = [
  {
    id: "sidan-scrolling",
    judul: "Sastra Lisan & Sidan-Scrolling",
    deskripsi:
      "Inventarisasi tradisi dan sastra lisan Belok/Sidan, serta video dokumenter kehidupan desa “Sidan-Scrolling”.",
    penanggungJawab: "Mazaya Syahida Yudhianto, Bahasa dan Sastra Indonesia",
  },
];
