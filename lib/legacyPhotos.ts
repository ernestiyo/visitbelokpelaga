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
