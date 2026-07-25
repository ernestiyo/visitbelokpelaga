import type { LegacyPhoto } from "./legacyPhotos";

// Pemetaan foto public/images/gastronomi ke slug hidangan di data/gastronomi.ts.
// Alt text ditulis berdasarkan isi foto asli (bukan dikarang generik). Urutan
// array = urutan slide saat hidangan punya lebih dari satu foto.
export const HIDANGAN_PHOTOS: Partial<Record<string, LegacyPhoto[]>> = {
  "ayam-betutu": [
    {
      src: "/images/gastronomi/ayam_betutu.jpg",
      alt: "Nasi bungkus daun pisang dengan suwiran Ayam Betutu berbumbu kuning, telur pindang, dan acar timun",
    },
  ],
  "mujair-nyat-nyat": [
    {
      src: "/images/gastronomi/mujair_nyat_nyat_1.jpg",
      alt: "Nasi dengan olahan ikan Mujair Nyat-Nyat berbumbu genep kehijauan dan acar timun pedas",
    },
    {
      src: "/images/gastronomi/mujair_nyat_nyat_2.jpg",
      alt: "Detail olahan ikan Mujair Nyat-Nyat dengan bumbu genep yang meresap ke daging",
    },
  ],
  "tipat-cantok": [
    {
      src: "/images/gastronomi/tipat_cantok_1.jpg",
      alt: "Tipat Cantok berupa ketupat dan tauge berbalut bumbu kacang gelap di atas piring hitam",
    },
    {
      src: "/images/gastronomi/tipat_cantok_2.jpg",
      alt: "Detail Tipat Cantok dengan siraman bumbu kacang dan kecap manis",
    },
  ],
  "sam-sam": [
    {
      src: "/images/gastronomi/sam_sam.jpg",
      alt: "Seporsi Sam-Sam dengan sate daging babi bertusuk, lawar, dan nasi putih dalam bungkus kertas",
    },
  ],
  "be-genyol": [
    {
      src: "/images/gastronomi/be_genyol.jpg",
      alt: "Potongan Be Genyol berbumbu kuning kehijauan yang empuk di atas kertas bungkus",
    },
  ],
  "lak-lak": [
    {
      src: "/images/gastronomi/lak_lak.jpg",
      alt: "Kue Lak-Lak hijau berbentuk bundar dengan taburan kelapa parut dan siraman gula merah cair",
    },
  ],
  lukis: [
    {
      src: "/images/gastronomi/lukis_2.jpg",
      alt: "Kue Lukis berbentuk lipatan segitiga dengan taburan kelapa parut dan gula merah cair di atas daun pisang",
    },
    {
      src: "/images/gastronomi/lukis_1.jpg",
      alt: "Detail kue Lukis dengan siraman gula aren yang mengilap",
    },
    {
      src: "/images/gastronomi/lukis_3.jpg",
      alt: "Kue Lukis di atas daun pisang dari jarak dekat, dengan taburan kelapa parut dan siraman gula merah yang merata",
    },
  ],
  "rujak-gula-bali": [
    {
      src: "/images/gastronomi/rujak_gula_1.jpg",
      alt: "Rujak Gula Bali berupa potongan buah disiram bumbu gula aren, cabai, dan terasi di atas piring merah",
    },
    {
      src: "/images/gastronomi/rujak_gula_2.jpg",
      alt: "Detail potongan buah Rujak Gula Bali berbalut bumbu gula aren kental",
    },
  ],
};
