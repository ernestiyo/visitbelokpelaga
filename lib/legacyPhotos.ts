export interface LegacyPhoto {
  src: string;
  alt: string;
  /** CSS object-position, dipakai saat crop default (center) memotong bagian penting foto */
  objectPosition?: string;
}

/**
 * Pemetaan foto lama (public/images/legacy) ke slug destinasi & nama komoditas
 * di /data — supaya alt text tetap bersumber dari data asli, bukan dikarang.
 */
export const DESTINASI_PHOTOS: Partial<Record<string, LegacyPhoto>> = {
  "air-terjun-nungnung": {
    src: "/images/legacy/foto-objek-wisata/nungnung-1.jpeg",
    alt: "Air Terjun Nungnung yang mengalir deras di antara tebing hijau Pelaga",
    objectPosition: "center bottom",
  },
  "pura-puncak-mangu": {
    src: "/images/legacy/foto-objek-wisata/pura-puncak-mangu.jpeg",
    alt: "Pura Puncak Mangu di puncak Gunung Catur diselimuti kabut",
  },
  "jembatan-tukad-bangkung": {
    src: "/images/legacy/foto-objek-wisata/tukad-bangkung-1.jpeg",
    alt: "Jembatan Tukad Bangkung membentang tinggi di atas lembah hijau",
  },
  "goa-maria-ratu-surga": {
    src: "/images/legacy/foto-objek-wisata/gua-maria-1.jpeg",
    alt: "Paviliun kayu beratap sirap di taman hijau kompleks Goa Maria Ratu Surga, Pelaga",
  },
  "badung-agro-techno-park": {
    src: "/images/legacy/foto-objek-wisata/badung-agro-techno-park.jpg",
    alt: "Gerbang pandang Badung Agro Techno Park dengan latar perbukitan hijau Petang",
  },
  "bali-beans-plantation": {
    src: "/images/legacy/foto-objek-wisata/balibeans-coffee.jpeg",
    alt: "Bangunan kafe dan pusat pengolahan kopi Bali Beans Plantation di Belok/Sidan",
  },
  "marigold-garden": {
    src: "/images/legacy/foto_agrikultur/marigold-landscape.jpg",
    alt: "Hamparan luas kebun bunga marigold jingga dengan latar rumah kaca dan perbukitan Belok/Sidan",
  },
  "air-terjun-tukad-bangkung": {
    src: "/images/legacy/foto-objek-wisata/air-terjun-tukad-bangkung-1.jpeg",
    alt: "Pengunjung menikmati Air Terjun Tukad Bangkung yang mengalir di antara tebing berhutan lebat Banjar Bukian",
  },
  "air-terjun-penikit": {
    src: "/images/legacy/foto-objek-wisata/air-terjun-penikit-1.jpg",
    alt: "Air Terjun Penikit yang tersembunyi di Banjar Penikit, Belok/Sidan, dikelilingi tebing dan vegetasi hijau",
  },
  "kebun-jeruk-kopi": {
    src: "/images/legacy/foto-objek-wisata/kebun-jeruk-kopi-1.jpg",
    alt: "Pohon jeruk berbuah lebat di kebun warga Belok/Sidan",
  },
  "green-asparagus-ayulestari": {
    src: "/images/legacy/foto-objek-wisata/green-asparagus-ayulestari-1.jpg",
    alt: "Barisan tanaman asparagus di bawah naungan plastik kebun Green Asparagus Ayulestari, Banjar Bukian",
  },
  "asparagus-belok-sidan": {
    src: "/images/legacy/foto-objek-wisata/asparagus-belok-sidan-1.jpg",
    alt: "Detail pucuk asparagus segar di kebun Banjar Penikit, Belok/Sidan",
  },
  "bali-jhon-swing": {
    src: "/images/legacy/foto-objek-wisata/bali-jhon-swing-1.jpg",
    alt: "Wahana ayunan (swing) Bali Jhon Swing dengan latar lembah dan perbukitan Pelaga",
  },
  "gunung-catur-via-pelaga": {
    src: "/images/legacy/foto-objek-wisata/gunung-catur-via-pelaga-1.jpg",
    alt: "Panorama rangkaian pegunungan dilihat dari jalur pendakian Gunung Catur, Pelaga, saat senja",
  },
  "trekking-semanik": {
    src: "/images/legacy/foto-objek-wisata/trekking-semanik-1.jpeg",
    alt: "Peserta trekking berjalan menyusuri jalur hutan bambu Semanik, Pelaga",
  },
  "trekking-hutan": {
    src: "/images/legacy/foto-objek-wisata/trekking-hutan-1.jpeg",
    alt: "Kelompok trekking beristirahat di jalur hutan Belok/Sidan dengan cahaya matahari menembus kanopi",
  },
  "agro-farming-cultural-hub": {
    src: "/images/legacy/foto-objek-wisata/agro-farming-cultural-hub.jpg",
    alt: "Wisatawan memetik kacang panjang bersama warga di kebun kawasan Agro Farming & Cultural Hub, Pelaga",
  },
  "desa-wisata-pucak-tinggan": {
    src: "/images/legacy/foto-objek-wisata/desa-wisata-pucak-tinggan.jpg",
    alt: "Gardu pandang kayu di Desa Wisata Pucak Tinggan menghadap perbukitan dan perkebunan Pelaga",
  },
  "pura-luhur-pucak-gegelang": {
    src: "/images/legacy/foto-objek-wisata/pura-luhur-pucak-gegelang.jpg",
    alt: "Kompleks Pura Luhur Pucak Gegelang dengan meru bertingkat di bawah langit cerah",
  },
  "pura-penataran-agung-bukian": {
    src: "/images/legacy/foto-objek-wisata/pura-penataran-agung-bukian.jpg",
    alt: "Kompleks Pura Penataran Agung Bukian dengan atap ijuk bertingkat dikelilingi hutan lebat",
  },
};

export const KOMODITAS_PHOTOS: Partial<Record<string, LegacyPhoto>> = {
  Kopi: {
    src: "/images/legacy/foto_agrikultur/kopi.jpg",
    alt: "Biji kopi hasil perkebunan dataran tinggi Petang",
  },
  Jeruk: {
    src: "/images/legacy/foto_agrikultur/jeruk.jpg",
    alt: "Jeruk segar hasil kebun warga Petang",
  },
  Alpukat: {
    src: "/images/legacy/foto_agrikultur/alpukat.jpeg",
    alt: "Alpukat hasil kebun dataran tinggi Pelaga",
  },
  Asparagus: {
    src: "/images/legacy/foto_agrikultur/asparagus.jpg",
    alt: "Asparagus segar komoditas unggulan Desa Pelaga",
  },
};

// Foto detail kedua — dipakai sebagai inset/overlap kecil di layout
// asimetris, bukan foto utama kartu.
export const DESTINASI_PHOTOS_SECONDARY: Partial<Record<string, LegacyPhoto>> = {
  "air-terjun-nungnung": {
    src: "/images/legacy/foto-objek-wisata/nungnung-2.jpeg",
    alt: "Detail aliran Air Terjun Nungnung dari sudut lain",
  },
  "jembatan-tukad-bangkung": {
    src: "/images/legacy/foto-objek-wisata/tukad-bangkung-2.jpeg",
    alt: "Detail struktur Jembatan Tukad Bangkung dari bawah lembah",
  },
  "goa-maria-ratu-surga": {
    src: "/images/legacy/foto-objek-wisata/gua-maria-2.jpeg",
    alt: "Sudut lain paviliun kayu di kompleks Goa Maria Ratu Surga, Pelaga, dikelilingi pepohonan rindang",
  },
  "marigold-garden": {
    src: "/images/legacy/foto_agrikultur/marigold-close-up.JPG",
    alt: "Detail kelopak bunga gumitir oranye Belok/Sidan",
  },
  "kebun-jeruk-kopi": {
    src: "/images/legacy/foto-objek-wisata/kebun-jeruk-kopi-2.jpg",
    alt: "Detail buah kopi merah matang siap panen di kebun Belok/Sidan",
  },
  "bali-beans-plantation": {
    src: "/images/legacy/foto-objek-wisata/bali-beans-plantation-2.jpg",
    alt: "Suasana perkebunan kopi Bali Beans Plantation di Belok/Sidan",
  },
};

export const HERO_PHOTO: LegacyPhoto = {
  src: "/images/legacy/foto-objek-wisata/tukad-bangkung-edited-hero.webp",
  alt: "Pemandangan lembah dan Jembatan Tukad Bangkung dari ketinggian",
};

export const GUMITIR_PHOTO: LegacyPhoto = {
  src: "/images/legacy/foto_agrikultur/marigold-hero.jpg",
  alt: "Hamparan bunga gumitir oranye di Belok/Sidan",
};

export const GUMITIR_PHOTO_DETAIL: LegacyPhoto = {
  src: "/images/legacy/foto_agrikultur/marigold-close-up.JPG",
  alt: "Detail kelopak bunga gumitir oranye Belok/Sidan",
};
