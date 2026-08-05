// Konten /pertanian. Sumber:
// - "Membaca Penyakit Tanaman: Cerita dari Kebun Jeruk Pelaga" + "Kalender Musim:
//   Indikator Rawan Lalat Buah", riset penyakit tanaman jeruk oleh Dahayu Sasmita
//   Dharma, wawancara dengan Pak I Wayan Debot (Kepala Dusun Bukian) dan Pak
//   Gunaba, petani jeruk Pelaga.
// - "Sosialisasi Proteksi Tanaman Perkebunan" (Kebun Sehat), riset & desain visual
//   Bamma Agasta Fazli Fayazzaim (Kehutanan).
//
// Sebelumnya bagian ini ada di /budaya, dipindah ke halaman sendiri supaya
// tidak memaksakan konten teknis pertanian ke narasi budaya/spiritual di sana
// (lihat data/budaya.ts). Halaman ini tetap ditautkan dari /budaya dan
// dari destinasi agrowisata terkait (mis. Agro Farming & Cultural Hub) supaya
// tidak jadi halaman yatim di luar identitas situs sebagai website wisata.
//
// Atribusi individu sengaja tidak ditampilkan di halaman ini (kredit
// lengkap tiap kontributor ada di /tentang lewat data/tim.ts).

// --- Kearifan Lokal Petani Jeruk ---

export interface KearifanLokalBagian {
  id: string;
  judul: string;
  paragraf: string[];
  sorotan?: string;
}

export const kearifanLokalIntro: string[] = [
  "Kebun jeruk di Pelaga mungkin cuma terlihat seperti hamparan hijau di lereng bukit. Tapi bagi petani yang setiap hari turun ke kebun, tanaman jeruk itu “berbicara”: lewat warna daun yang berubah, buah yang tiba-tiba rontok, atau batang yang mulai membusuk.",
  "Selama beberapa minggu, tim riset unit ini menyusuri kebun-kebun jeruk di Pelaga dan berbincang dengan para petani untuk mendokumentasikan sesuatu yang jarang ditulis: pengetahuan yang mereka kumpulkan sendiri dari pengalaman turun-temurun, bukan dari buku atau penyuluhan dinas.",
];

export const kearifanLokalBagianList: KearifanLokalBagian[] = [
  {
    id: "ketika-jeruk-sakit",
    judul: "Ketika Jeruk Mulai “Sakit”",
    paragraf: [
      "Bagi petani, penyakit pada jeruk bukan konsep medis, melainkan sesuatu yang dikenali dari perubahan yang kasat mata. Pak Kadus Wayan Debot punya istilahnya sendiri untuk daun yang tidak sehat: warnanya kuning, tapi kuning yang “tidak mulus”, masih ada campuran hijau yang tidak rata. Ada juga hama yang oleh warga setempat disebut “pipi”, yang sebenarnya adalah kepik daun.",
      "Kosakata seperti ini penting karena ia adalah hasil pengamatan bertahun-tahun terhadap kebun yang sama. Diagnosis dimulai dari bagian tanaman yang paling dulu menunjukkan gejala (biasanya daun atau bunga) sebelum menyebar ke bagian lain. Musuh yang paling sering disebut oleh kedua petani, tanpa diminta, adalah lalat buah.",
    ],
    sorotan:
      "“Pipi”, istilah warga setempat untuk kepik daun, salah satu kosakata lokal yang lahir dari bertahun-tahun mengamati kebun yang sama.",
  },
  {
    id: "satu-hama-dua-cerita",
    judul: "Satu Hama, Dua Cerita",
    paragraf: [
      "Ketika ditanya kapan lalat buah datang, Pak Kadus dan Pak Gunaba tidak sepenuhnya sepakat. Pak Kadus meyakini lalat buah muncul menjelang musim kemarau, sekitar Maret hingga Agustus, bertepatan dengan masa berbunga, dan menurutnya, cuaca tidak terlalu berpengaruh. Pak Gunaba justru mengaitkan kemunculannya dengan musim hujan, ketika bunga mulai rontok dan buah muda mulai terbentuk seukuran bola bekel.",
      "Perbedaan ini bukan berarti salah satu keliru. Justru di sinilah pengetahuan lokal menunjukkan wajah aslinya: tidak seragam, dibangun dari pengamatan masing-masing kebun, dan terus disesuaikan dari musim ke musim. Yang konsisten dari keduanya, risiko meningkat di sekitar masa berbunga hingga buah muda terbentuk: siapa pun yang mengalaminya lebih dulu mengaitkannya dengan cuaca yang sedang berlangsung saat itu.",
    ],
    sorotan:
      "Pengetahuan lokal tidak seragam: ia dibangun dari pengamatan tiap kebun, bukan satu aturan yang berlaku sama untuk semua petani.",
  },
  {
    id: "obat-pabrikan-racikan-sendiri",
    judul: "Antara Obat Pabrikan dan Racikan Sendiri",
    paragraf: [
      "Ketika tanaman sakit, tidak semua petani punya akses yang sama terhadap penanganan. Pak Kadus menyemprot dengan obat bernama Risotin, meski ia mengakui hama itu hilang lalu datang lagi dalam tiga hari. Pak Gunaba mengaku jarang menggunakan obat karena mahal: ketika terpaksa, ia mencampur sendiri hingga tiga botol obat berbeda, praktik yang oleh warga disebut “ngoplos”, tanpa ia sendiri ingat betul dari mana ia mempelajarinya.",
      "Biaya penanganan pun tidak kecil. Menyemprot 500 pohon sekali jalan bisa menghabiskan sekitar Rp500.000, dan perlu dilakukan rutin: dua kali seminggu di musim kemarau, berkurang jadi sebulan sekali saat musim hujan tiba. Di luar bahan kimia, ada juga praktik yang lebih tua: buah yang sudah membusuk dibiarkan saja, menjadi pupuk alami bagi tanah kebun.",
    ],
  },
  {
    id: "panen-bertemu-pasar",
    judul: "Ketika Panen Bertemu Pasar",
    paragraf: [
      "Banyak keputusan yang tampak seperti keputusan “kesehatan tanaman” sebenarnya juga keputusan ekonomi. Pak Kadus menyebut, jeruk sering dipanen lebih awal sebelum sempat rontok atau busuk, karena tengkulak dari Pelaga dan desa tetangga sudah menunggu. Pak Gunaba menambahkan, harga jeruk bisa naik jika panen ditahan sedikit lebih lambat, tapi risikonya, semakin lama menunggu, semakin besar peluang buah rusak duluan oleh hama.",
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

// --- Kalender Musim: Indikator Rawan Lalat Buah ---

export type StatusMusimJeruk = "siaga-tinggi" | "waspada" | "musim-panen";

export interface BulanMusimJeruk {
  /** Index bulan, 0 = Januari */
  bulan: number;
  status: StatusMusimJeruk;
}

// Sumber: gabungan pengamatan Pak Kadus (Mar-Ags, menjelang kemarau) dan Pak
// Gunaba (Nov-Feb, musim hujan), lihat kearifanLokalBagianList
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
    "Bulan yang disebut berisiko oleh kedua petani: waktunya periksa kebun lebih sering.",
  waspada:
    "Disebut berisiko oleh salah satu petani: pantau bunga dan buah muda secara berkala.",
  "musim-panen":
    "Fokus menjaga buah matang dari kerusakan, sambil tetap waspada hama.",
};

export const titikTemuDuaPetani: string =
  "Maret adalah satu-satunya bulan yang disebut berisiko oleh Pak Kadus maupun Pak Gunaba: periksa daun dan bunga lebih sering di bulan ini.";

export const catatanMetodeKalenderMusim: string[] = [
  "Pak Kadus menyebut lalat buah datang menjelang kemarau (Maret–Agustus, saat berbunga) dan tidak muncul di musim hujan. Pak Gunaba justru mengaitkannya dengan musim hujan, saat bunga rontok dan buah muda mulai terbentuk, dengan panen di Agustus–Oktober.",
  "Kalender ini menampilkan kedua versi apa adanya, perbedaan ini sendiri adalah temuan penting: pengetahuan lokal terbentuk dari pengamatan tiap kebun, bukan aturan tunggal yang berlaku sama untuk semua petani.",
];

// --- Pengetahuan & Praktik Kebun (ringkasan "Kebun Sehat") ---

export interface TanamanProteksi {
  id: string;
  nama: string;
  namaLatin: string;
  jumlahMasalah: number;
}

export const tanamanProteksiList: TanamanProteksi[] = [
  { id: "jeruk", nama: "Jeruk", namaLatin: "Citrus spp.", jumlahMasalah: 4 },
  { id: "durian", nama: "Durian", namaLatin: "Durio zibethinus", jumlahMasalah: 4 },
  { id: "asparagus", nama: "Asparagus", namaLatin: "Asparagus officinalis", jumlahMasalah: 4 },
  { id: "kopi", nama: "Kopi", namaLatin: "Coffea spp.", jumlahMasalah: 5 },
];

export interface PrinsipPHT {
  id: string;
  judul: string;
  deskripsi: string;
}

export const prinsipPHTList: PrinsipPHT[] = [
  {
    id: "bibit-sehat",
    judul: "Bibit Sehat",
    deskripsi: "Gunakan bibit bersertifikat dan bebas penyakit.",
  },
  {
    id: "sanitasi-kebun",
    judul: "Sanitasi Kebun",
    deskripsi: "Bersihkan sisa tanaman dan bagian yang sakit.",
  },
  {
    id: "drainase-baik",
    judul: "Drainase Baik",
    deskripsi: "Hindari genangan air di sekitar perakaran.",
  },
  {
    id: "pemantauan-rutin",
    judul: "Pemantauan Rutin",
    deskripsi: "Inspeksi berkala untuk deteksi dini gejala.",
  },
  {
    id: "varietas-tahan",
    judul: "Varietas Tahan",
    deskripsi: "Pilih varietas yang tahan terhadap penyakit.",
  },
  {
    id: "kendali-tepat",
    judul: "Kendali Tepat",
    deskripsi: "Kombinasi biologis dan kimia sesuai anjuran.",
  },
];
