import type { DesaSlug, KategoriDestinasi, Koordinat } from "./destinasi";
import { destinasiList } from "./destinasi";

export type JenisLokasi = "attraction" | "amenities" | "accommodation" | "facility";
export type SubJenisAmenities = "resto" | "cafe" | "warung";
export type SubJenisAccommodation =
  | "hotel"
  | "homestay"
  | "villa"
  | "resort"
  | "glamping"
  | "eco-lodge";
export type JenisFasilitas =
  | "SPBU"
  | "ATM"
  | "Apotek"
  | "Konter HP"
  | "Swalayan"
  | "Rumah Sakit"
  | "Puskesmas"
  | "Laundry"
  | "Bengkel"
  | "Lapangan";

interface LokasiBase {
  id: string;
  slug: string;
  desa: DesaSlug;
  nama: string;
  deskripsi: string;
  koordinat: Koordinat;
  jamBuka: string;
}

export interface AttractionLokasi extends LokasiBase {
  jenis: "attraction";
  kategori: KategoriDestinasi;
  hargaTiket: number | null;
}

export interface AmenitiesLokasi extends LokasiBase {
  jenis: "amenities";
  subJenis: SubJenisAmenities;
  rentangHarga: string;
}

export interface AccommodationLokasi extends LokasiBase {
  jenis: "accommodation";
  subJenis: SubJenisAccommodation;
  hargaMulaiPerMalam: number;
}

export interface FacilityLokasi extends LokasiBase {
  jenis: "facility";
  jenisFasilitas: JenisFasilitas;
}

export type Lokasi = AttractionLokasi | AmenitiesLokasi | AccommodationLokasi | FacilityLokasi;

// Attraction dipetakan langsung dari data/destinasi.ts (sumber tunggal untuk
// tempat wisata) — lihat catatan rekonsiliasi guidebook di file tsb.
const attractionLokasi: AttractionLokasi[] = destinasiList.map((destinasi) => ({
  jenis: "attraction",
  id: destinasi.id,
  slug: destinasi.slug,
  desa: destinasi.desa,
  nama: destinasi.nama,
  deskripsi: destinasi.deskripsi,
  koordinat: destinasi.koordinat,
  jamBuka: destinasi.jamBuka,
  kategori: destinasi.kategori,
  hargaTiket: destinasi.hargaTiket,
}));

// Sumber: guidebook wisata kolaborator KKN, dicek-silang ke Google Maps
// (Juli 2026). 3 warung dari guidebook (Warung Bu Komang, Warung Makan
// Merta Sari Bali, Bakso Ayam & Mie Ayam Gajah Mada) dikeluarkan karena
// tidak ditemukan di Google Maps — belum ada koordinat lapangan.
//
// subJenis "resto" dipertahankan cuma untuk Pondok Gurami Asparagus Pelaga
// & ACK Pelaga (skala rumah makan, bukan warung kaki lima); sisanya diberi
// subJenis "warung" mengikuti skala & rentang harga sebenarnya di lapangan.
const amenitiesLokasi: AmenitiesLokasi[] = [
  {
    jenis: "amenities",
    id: "amenities-pelaga-01",
    slug: "tikumbar-cafe",
    desa: "pelaga",
    nama: "Tikumbar Cafe",
    deskripsi:
      "Kafe terbuka di Banjar Bukian yang menyatu dengan area glamping dan camping ground, menyajikan kopi lokal dan camilan dengan panorama pegunungan. Cocok untuk work from cafe.",
    koordinat: { lat: -8.3174658, lng: 115.2269954 },
    jamBuka: "24 jam",
    subJenis: "cafe",
    rentangHarga: "Rp25.000 - Rp75.000",
  },
  {
    jenis: "amenities",
    id: "amenities-pelaga-02",
    slug: "kopi-dmalu",
    desa: "pelaga",
    nama: "Kopi D'Malu",
    deskripsi:
      "Kedai kopi dengan view menghadap hamparan persawahan dan perbukitan, mengangkat cita rasa kopi lokal Pelaga. Menu andalan espresso, cappuccino, manual brew, dan kopi tubruk.",
    koordinat: { lat: -8.327292, lng: 115.2224841 },
    jamBuka: "08.00 - 19.30 WITA",
    subJenis: "cafe",
    rentangHarga: "Rp50.000 - Rp75.000",
  },
  {
    jenis: "amenities",
    id: "amenities-belok-sidan-01",
    slug: "bali-beans-plantation",
    desa: "belok-sidan",
    nama: "Bali Beans Plantation",
    deskripsi:
      "Perkebunan dan pusat pengolahan kopi berkonsep crop to cup — sisi cafe-nya menyajikan kopi Arabika Bali organik. Lokasi yang sama juga terdaftar sebagai atraksi tur kebun kopi.",
    koordinat: { lat: -8.2564276, lng: 115.2450343 },
    jamBuka: "09.00 - 16.00 WITA (Minggu s/d 17.00)",
    subJenis: "cafe",
    rentangHarga: "Rp50.000 - Rp100.000",
  },
  {
    jenis: "amenities",
    id: "amenities-belok-sidan-02",
    slug: "orane-cafe",
    desa: "belok-sidan",
    nama: "Orane Cafe",
    deskripsi:
      "Kafe modern yang menyatu dengan lingkungan pedesaan Belok/Sidan, dengan panorama alam terbuka ke arah Gunung Agung. Menyajikan kopi, non-kopi, dan hidangan utama.",
    koordinat: { lat: -8.2570163, lng: 115.2274822 },
    jamBuka: "08.00 - 17.00 WITA (Sabtu-Minggu s/d 18.00; Selasa tutup)",
    subJenis: "cafe",
    rentangHarga: "Rp25.000 - Rp50.000",
  },
  {
    jenis: "amenities",
    id: "amenities-pelaga-03",
    slug: "kiadan-coffee-farm-bali",
    desa: "pelaga",
    nama: "Kiadan Coffee Farm Bali",
    deskripsi:
      "Kedai kopi sederhana di tengah perkebunan kopi milik masyarakat Banjar Kiadan. Menyajikan Arabika Pelaga seduh manual, dengan penjelasan proses budidaya langsung dari pemiliknya.",
    koordinat: { lat: -8.2961441, lng: 115.2224817 },
    jamBuka: "10.00 - 15.00 WITA (Jumat 13.00-15.00; Sabtu-Minggu s/d 16.00)",
    subJenis: "cafe",
    rentangHarga: "Rp10.000 - Rp25.000",
  },
  {
    jenis: "amenities",
    id: "amenities-pelaga-04",
    slug: "bali-jhon-swing",
    desa: "pelaga",
    nama: "Bali Jhon Swing",
    deskripsi:
      "Sisi resto & cafe dari destinasi wahana ayunan (swing) dengan latar lembah dan perbukitan Pelaga. Biaya swing umumnya terpisah dari makanan.",
    koordinat: { lat: -8.3322342, lng: 115.2280747 },
    jamBuka: "08.00 - 17.00 WITA",
    subJenis: "cafe",
    rentangHarga: "Rp30.000 - Rp100.000",
  },
  {
    jenis: "amenities",
    id: "amenities-pelaga-05",
    slug: "semanik-kopi",
    desa: "pelaga",
    nama: "Semanik Kopi",
    deskripsi:
      "Kedai kopi lokal di kawasan Banjar Semanik. Guidebook memasukkannya ke daftar cafe tanpa deskripsi rinci — informasi lapangan masih perlu dilengkapi.",
    koordinat: { lat: -8.2895683, lng: 115.2185576 },
    jamBuka: "Tidak tercantum",
    subJenis: "cafe",
    rentangHarga: "Belum ada data",
  },
  {
    jenis: "amenities",
    id: "amenities-belok-sidan-03",
    slug: "kopi-bali-arabica-badung-atp",
    desa: "belok-sidan",
    nama: "Kopi Bali Arabica Badung ATP",
    deskripsi:
      "Kedai kopi di dalam kawasan Badung Agro Techno Park, menyajikan kopi Arabika dengan pemandangan pegunungan dan Jembatan Tukad Bangkung.",
    koordinat: { lat: -8.2904358, lng: 115.2390427 },
    jamBuka: "09.00 - 16.00 WITA",
    subJenis: "cafe",
    rentangHarga: "Belum ada data",
  },
  {
    jenis: "amenities",
    id: "amenities-pelaga-06",
    slug: "kantin-ayu",
    desa: "pelaga",
    nama: "Kantin Ayu",
    deskripsi:
      "Warung dekat Jembatan Tukad Bangkung dengan menu bervariasi dari masakan Bali sampai hidangan modern. Andalan: nasi campur rumahan dan ayam goreng sambal.",
    koordinat: { lat: -8.294009, lng: 115.2304663 },
    jamBuka: "08.00 - 22.00 WITA",
    subJenis: "warung",
    rentangHarga: "Rp15.000 - Rp30.000",
  },
  {
    jenis: "amenities",
    id: "amenities-pelaga-07",
    slug: "warung-lawar-pan-gede",
    desa: "pelaga",
    nama: "Warung Lawar Pan Gede",
    deskripsi:
      "Warung khas Bali di area Jembatan Tukad Bangkung yang dikenal dengan lawar dan sam-sam gulingnya, dengan pemandangan lembah.",
    koordinat: { lat: -8.2936366, lng: 115.2303776 },
    jamBuka: "09.00 - 17.00 WITA (Minggu mulai 08.00)",
    subJenis: "warung",
    rentangHarga: "Belum ada data",
  },
  {
    jenis: "amenities",
    id: "amenities-pelaga-08",
    slug: "bakso-b2-manado",
    desa: "pelaga",
    nama: "Bakso B2 Manado",
    deskripsi:
      "Warung bakso babi dengan kuah gurih dan sambal rica, berlokasi di Jl. Catur dekat Jembatan Tukad Bangkung. Non-halal.",
    koordinat: { lat: -8.2934245, lng: 115.2302625 },
    jamBuka: "08.00 - 20.00 WITA (Minggu s/d 13.00)",
    subJenis: "warung",
    rentangHarga: "Rp20.000 - Rp35.000",
  },
  {
    jenis: "amenities",
    id: "amenities-pelaga-09",
    slug: "warung-samsam-pelaga",
    desa: "pelaga",
    nama: "Warung Samsam Pelaga",
    deskripsi:
      "Warung babi guling/sam-sam di tepi tebing Jl. Catur dengan pemandangan alam. Andalan: nasi samsam guling dengan sayur daun ketela. Non-halal.",
    koordinat: { lat: -8.2933038, lng: 115.2298768 },
    jamBuka: "09.00 - 18.00 WITA",
    subJenis: "warung",
    rentangHarga: "Rp25.000 - Rp40.000",
  },
  {
    jenis: "amenities",
    id: "amenities-pelaga-10",
    slug: "pondok-gurami-asparagus-pelaga",
    desa: "pelaga",
    nama: "Pondok Gurami Asparagus Pelaga",
    deskripsi:
      "Rumah makan air tawar dengan andalan sup asparagus kepiting/ayam dan gurami bakar, memanfaatkan asparagus hasil pertanian setempat.",
    koordinat: { lat: -8.2936397, lng: 115.2306587 },
    jamBuka: "08.00 - 17.00 WITA",
    subJenis: "resto",
    rentangHarga: "Rp35.000 - Rp70.000",
  },
  {
    jenis: "amenities",
    id: "amenities-pelaga-11",
    slug: "waroeng-plaga-taste",
    desa: "pelaga",
    nama: "Waroeng Plaga Taste",
    deskripsi:
      "Warung bergaya kekinian yang menyajikan nasi goreng Plaga, burger, dan pasta dengan harga terjangkau.",
    koordinat: { lat: -8.2938747, lng: 115.2308676 },
    jamBuka: "08.00 - 22.00 WITA",
    subJenis: "warung",
    rentangHarga: "Rp20.000 - Rp45.000",
  },
  {
    jenis: "amenities",
    id: "amenities-pelaga-12",
    slug: "warung-bu-desi",
    desa: "pelaga",
    nama: "Warung Bu Desi",
    deskripsi:
      "Warung nasi campur ayam betutu suwir dengan sambal matah, berlokasi di titik tinggi dengan pemandangan langsung ke Jembatan Tukad Bangkung.",
    koordinat: { lat: -8.295452, lng: 115.2313213 },
    jamBuka: "08.00 - 18.00 WITA",
    subJenis: "warung",
    rentangHarga: "Rp15.000 - Rp25.000",
  },
  {
    jenis: "amenities",
    id: "amenities-belok-sidan-04",
    slug: "warung-makan-summer-alam",
    desa: "belok-sidan",
    nama: "Warung Makan Summer Alam",
    deskripsi:
      "Rumah makan air tawar dengan menu andalan mujair nyat-nyat, berlatar Jembatan Tukad Bangkung dan pegunungan Catur.",
    koordinat: { lat: -8.29599, lng: 115.238563 },
    jamBuka: "09.00 - 21.00 WITA",
    subJenis: "warung",
    rentangHarga: "Rp12.000 - Rp25.000",
  },
  {
    jenis: "amenities",
    id: "amenities-belok-sidan-05",
    slug: "warung-makan-dwi-lestari",
    desa: "belok-sidan",
    nama: "Warung Makan Dwi Lestari",
    deskripsi:
      "Rumah makan Nusantara dengan nasi campur Jawa, rawon, dan ayam goreng laos. Terkenal dengan mujair nyat-nyat dan view Jembatan Tukad Bangkung.",
    koordinat: { lat: -8.2963178, lng: 115.2354458 },
    jamBuka: "09.00 - 20.00 WITA",
    subJenis: "warung",
    rentangHarga: "Rp15.000 - Rp30.000",
  },
  {
    jenis: "amenities",
    id: "amenities-belok-sidan-06",
    slug: "warung-bu-kadek-sri",
    desa: "belok-sidan",
    nama: "Warung Bu Kadek Sri",
    deskripsi:
      "Warung Nusantara dengan sayur urab plecing dan ayam goreng lengkuas, juga menyajikan mujair nyat-nyat.",
    koordinat: { lat: -8.2965155, lng: 115.2358006 },
    jamBuka: "Tidak tercantum",
    subJenis: "warung",
    rentangHarga: "Rp15.000 - Rp25.000",
  },
  {
    jenis: "amenities",
    id: "amenities-belok-sidan-07",
    slug: "warung-jawa-halal",
    desa: "belok-sidan",
    nama: "Warung Jawa Halal",
    deskripsi:
      "Warung halal di Jl. Catur dengan nasi rames, soto ayam Lamongan, dan lalapan — salah satu dari sedikit pilihan halal di kawasan ini.",
    koordinat: { lat: -8.2860705, lng: 115.2396604 },
    jamBuka: "Tidak tercantum",
    subJenis: "warung",
    rentangHarga: "Rp15.000 - Rp25.000",
  },
  {
    jenis: "amenities",
    id: "amenities-pelaga-13",
    slug: "ack-pelaga",
    desa: "pelaga",
    nama: "ACK Pelaga",
    deskripsi:
      "Gerai ayam goreng krispi dan burger lokal di Banjar Kiadan, dekat titik awal pendakian Gunung Catur. Buka sampai malam.",
    koordinat: { lat: -8.29643, lng: 115.2220917 },
    jamBuka: "08.30 - 22.00 WITA",
    subJenis: "resto",
    rentangHarga: "Rp12.000 - Rp25.000",
  },
  {
    jenis: "amenities",
    id: "amenities-belok-sidan-08",
    slug: "warung-mertha-giri-58",
    desa: "belok-sidan",
    nama: "Warung Mertha Giri 58",
    deskripsi:
      "Rumah makan air tawar dengan mujair goreng kering dan plecing kangkung, di Jl. Catur.",
    koordinat: { lat: -8.2977978, lng: 115.2362542 },
    jamBuka: "Tidak tercantum",
    subJenis: "warung",
    rentangHarga: "Rp20.000 - Rp35.000",
  },
  {
    jenis: "amenities",
    id: "amenities-belok-sidan-09",
    slug: "warung-pan-dipa",
    desa: "belok-sidan",
    nama: "Warung Pan Dipa",
    deskripsi:
      "Warung khas Bali di Jl. Catur dengan nasi campur rumahan, ayam goreng sambal, dan lawar ayam.",
    koordinat: { lat: -8.2930195, lng: 115.2387359 },
    jamBuka: "09.30 - 20.30 WITA",
    subJenis: "warung",
    rentangHarga: "Rp15.000 - Rp30.000",
  },
  {
    jenis: "amenities",
    id: "amenities-belok-sidan-10",
    slug: "warung-alam-bali-18",
    desa: "belok-sidan",
    nama: "Warung Alam Bali 18",
    deskripsi:
      "Warung di Banjar Belok dengan sate lilit ayam dan bebek goreng krispi, tempat yang tertata rapi dengan lanskap terbuka.",
    koordinat: { lat: -8.278471, lng: 115.2405132 },
    jamBuka: "10.00 - 22.00 WITA",
    subJenis: "warung",
    rentangHarga: "Rp25.000 - Rp50.000",
  },
  // Tambahan Juli 2026: Warung Bu Ketut Ani disebut eksplisit di itinerary
  // 2D1N guidebook (makan siang 12.00) tapi luput dari daftar Rumah Makan
  // di ekstraksi pertama. Warung Bu Ani 1 & Yummy Kitchen adalah permintaan
  // user langsung — TIDAK ADA di guidebook, dicek manual ke Google Maps.
  {
    jenis: "amenities",
    id: "amenities-pelaga-14",
    slug: "warung-bu-ketut-ani",
    desa: "pelaga",
    nama: "Warung Bu Ketut Ani",
    deskripsi:
      "Warung masakan Bali autentik di Banjar Kiadan dengan mujair nyat-nyat, nasi ayam betutu, dan nasi merah berlauk sup kacang.",
    koordinat: { lat: -8.2964432, lng: 115.2221364 },
    jamBuka: "Tidak tercantum",
    subJenis: "resto",
    rentangHarga: "Sekitar Rp28.000 per porsi",
  },
  {
    jenis: "amenities",
    id: "amenities-pelaga-15",
    slug: "yummy-kitchen",
    desa: "pelaga",
    nama: "Yummy Kitchen",
    deskripsi:
      "Rumah makan di Jl. Catur dengan porsi besar dan bahan segar, buka dari pagi sampai malam. Sering jadi titik kumpul komunitas lari/hash.",
    koordinat: { lat: -8.2942681, lng: 115.2312425 },
    jamBuka: "08.30 - 22.00 WITA",
    subJenis: "resto",
    rentangHarga: "Belum ada data",
  },
  {
    jenis: "amenities",
    id: "amenities-belok-sidan-11",
    slug: "warung-bu-ani-1",
    desa: "belok-sidan",
    nama: "Warung Bu Ani 1",
    deskripsi:
      "Warung mujair/ikan air tawar sederhana di Belok/Sidan, buka dari pagi sampai sore. Pilihan menunya terbatas.",
    koordinat: { lat: -8.2735038, lng: 115.2276379 },
    jamBuka: "07.00 - 19.00 WITA",
    subJenis: "resto",
    rentangHarga: "Belum ada data",
  },
];

// Sumber: guidebook wisata kolaborator KKN, dicek-silang ke Google Maps
// (Juli 2026). subJenis "resort"/"glamping"/"eco-lodge" ditambah khusus
// untuk data ini — mayoritas akomodasi di kawasan Pelaga/Belok-Sidan
// memang bukan hotel/homestay/villa konvensional.
const accommodationLokasi: AccommodationLokasi[] = [
  {
    jenis: "accommodation",
    id: "accommodation-pelaga-01",
    slug: "pelaga-eco-park",
    desa: "pelaga",
    nama: "Pelaga Eco Park",
    deskripsi:
      "Akomodasi berkonsep eco-tourism yang memadukan penginapan dengan trekking, camping, dan aktivitas luar ruang. Unit dilengkapi air panas, balkon/teras pribadi, dan Wi-Fi.",
    koordinat: { lat: -8.3463223, lng: 115.2166559 },
    jamBuka: "Resepsionis 10.00 - 20.00 WITA (menginap 24 jam)",
    subJenis: "eco-lodge",
    hargaMulaiPerMalam: 700000,
  },
  {
    jenis: "accommodation",
    id: "accommodation-pelaga-02",
    slug: "bagus-agro-pelaga-resort",
    desa: "pelaga",
    nama: "Bagus Agro Pelaga Resort",
    deskripsi:
      "Resort berbintang berkonsep wellness retreat dan agrowisata, dikelilingi perkebunan organik. Fasilitas: restoran, kolam renang, spa, yoga pavilion, jalur trekking, kebun organik.",
    koordinat: { lat: -8.2845269, lng: 115.2254609 },
    jamBuka: "24 jam",
    subJenis: "resort",
    hargaMulaiPerMalam: 1300000,
  },
  {
    jenis: "accommodation",
    id: "accommodation-pelaga-03",
    slug: "the-bejalin-eco-retreat",
    desa: "pelaga",
    nama: "The Bejalin Eco Retreat",
    deskripsi:
      "Akomodasi eksklusif bergaya retreat dengan vila privat, kamar mandi modern, balkon pribadi, dan pemandangan hutan serta lembah. Sebagian unit punya kolam renang pribadi.",
    koordinat: { lat: -8.3125031, lng: 115.2116744 },
    jamBuka: "Tidak tercantum",
    subJenis: "villa",
    hargaMulaiPerMalam: 1500000,
  },
  {
    jenis: "accommodation",
    id: "accommodation-pelaga-04",
    slug: "tikumbar-glamping",
    desa: "pelaga",
    nama: "Tikumbar Glamping",
    deskripsi:
      "Penginapan berkonsep glamping dan camping ground di Banjar Bukian, dengan tenda/kabin berfasilitas tempat tidur, kamar mandi, listrik, Wi-Fi di area tertentu, kafe, dan area api unggun.",
    koordinat: { lat: -8.3174658, lng: 115.2269954 },
    jamBuka: "24 jam",
    subJenis: "glamping",
    hargaMulaiPerMalam: 400000,
  },
  {
    jenis: "accommodation",
    id: "accommodation-belok-sidan-01",
    slug: "plaga-eco-village",
    desa: "belok-sidan",
    nama: "Plaga Eco Village",
    deskripsi:
      "Penginapan bernuansa pedesaan dan ramah lingkungan, kamar berfasilitas air panas, Wi-Fi, balkon, dan pemandangan perkebunan atau lembah. Sebagian unit punya ruang keluarga.",
    koordinat: { lat: -8.2679598, lng: 115.2492736 },
    jamBuka: "24 jam",
    subJenis: "eco-lodge",
    hargaMulaiPerMalam: 800000,
  },
  {
    jenis: "accommodation",
    id: "accommodation-belok-sidan-02",
    slug: "pondok-kanginan",
    desa: "belok-sidan",
    nama: "Pondok Kanginan",
    deskripsi:
      "Penginapan sederhana di Banjar Lawak dengan suasana pedesaan tenang, dikelilingi sawah dan kebun kopi. Fasilitas dasar: kamar tidur dan kamar mandi.",
    koordinat: { lat: -8.2664243, lng: 115.2482861 },
    jamBuka: "Tidak tercantum",
    subJenis: "homestay",
    hargaMulaiPerMalam: 400000,
  },
];

// Sumber: guidebook wisata kolaborator KKN (seksi "Fasilitas Penunjang"),
// dicek-silang ke Google Maps (Juli 2026). Pertashop & Lapangan Umum
// Belok/Sidan dikeluarkan — tidak ditemukan di Google Maps, belum ada
// koordinat lapangan. Deskripsi disusun singkat dari jenis+lokasi karena
// guidebook tidak menyediakan kolom deskripsi untuk data fasilitas.
const facilityLokasi: FacilityLokasi[] = [
  {
    jenis: "facility",
    id: "facility-pelaga-01",
    slug: "spbu-pertamina-5480326",
    desa: "pelaga",
    nama: "SPBU Pertamina 54.803.26",
    deskripsi: "SPBU di kawasan Pelaga, terdaftar di Google Maps sebagai 'Pertamina SPBU Pelaga'.",
    koordinat: { lat: -8.3270575, lng: 115.2226956 },
    jamBuka: "07.00 - 20.00 WITA",
    jenisFasilitas: "SPBU",
  },
  {
    jenis: "facility",
    id: "facility-pelaga-02",
    slug: "lapangan-umum-pelaga",
    desa: "pelaga",
    nama: "Lapangan Umum Pelaga",
    deskripsi: "Lapangan umum di kawasan Pelaga.",
    koordinat: { lat: -8.2917351, lng: 115.2259216 },
    jamBuka: "24 jam",
    jenisFasilitas: "Lapangan",
  },
  {
    jenis: "facility",
    id: "facility-pelaga-03",
    slug: "atm-bri",
    desa: "pelaga",
    nama: "ATM BRI",
    deskripsi: "Mesin ATM BRI di kawasan Pelaga.",
    koordinat: { lat: -8.2950017, lng: 115.2262066 },
    jamBuka: "24 jam",
    jenisFasilitas: "ATM",
  },
  {
    jenis: "facility",
    id: "facility-pelaga-04",
    slug: "apotek-alvaro-farma",
    desa: "pelaga",
    nama: "Apotek Alvaro Farma",
    deskripsi:
      "Apotek di kawasan Pelaga — menurut review pengunjung, satu-satunya apotek di Pelaga.",
    koordinat: { lat: -8.2989192, lng: 115.2215388 },
    jamBuka: "07.30 - 21.00 WITA",
    jenisFasilitas: "Apotek",
  },
  {
    jenis: "facility",
    id: "facility-pelaga-05",
    slug: "ayu-s-cellular",
    desa: "pelaga",
    nama: "Ayu S Cellular",
    deskripsi: "Konter pulsa dan aksesori HP di kawasan Pelaga.",
    koordinat: { lat: -8.2937631, lng: 115.2303552 },
    jamBuka: "07.30 - 21.00 WITA",
    jenisFasilitas: "Konter HP",
  },
  {
    jenis: "facility",
    id: "facility-belok-sidan-01",
    slug: "abs-cellular",
    desa: "belok-sidan",
    nama: "ABS Cellular",
    deskripsi: "Konter pulsa dan aksesori HP di kawasan Belok/Sidan.",
    koordinat: { lat: -8.2944385, lng: 115.2388568 },
    jamBuka: "07.00 - 20.30 WITA",
    jenisFasilitas: "Konter HP",
  },
  {
    jenis: "facility",
    id: "facility-pelaga-06",
    slug: "indomaret-point",
    desa: "pelaga",
    nama: "Indomaret Point",
    deskripsi:
      "Minimarket di kawasan Pelaga, terdaftar di Google Maps sebagai 'Indomaret Pucak Mangu'.",
    koordinat: { lat: -8.2954247, lng: 115.2247445 },
    jamBuka: "Tidak tercantum",
    jenisFasilitas: "Swalayan",
  },
  {
    jenis: "facility",
    id: "facility-pelaga-07",
    slug: "bali-fortuna",
    desa: "pelaga",
    nama: "Bali Fortuna",
    deskripsi: "Swalayan di kawasan Pelaga.",
    koordinat: { lat: -8.2938954, lng: 115.2256553 },
    jamBuka: "06.00 - 23.15 WITA",
    jenisFasilitas: "Swalayan",
  },
  {
    jenis: "facility",
    id: "facility-pelaga-08",
    slug: "tara-merta-jaya",
    desa: "pelaga",
    nama: "Tara Merta Jaya",
    deskripsi:
      "Toko bahan bangunan/swalayan di koridor Jl. Catur, Pelaga — Google Maps mengategorikannya sebagai toko bahan bangunan.",
    koordinat: { lat: -8.2957436, lng: 115.2314867 },
    jamBuka: "08.00 - 17.00 WITA",
    jenisFasilitas: "Swalayan",
  },
  {
    jenis: "facility",
    id: "facility-belok-sidan-02",
    slug: "toko-amertha",
    desa: "belok-sidan",
    nama: "Toko Amertha",
    deskripsi: "Swalayan di kawasan Belok/Sidan.",
    koordinat: { lat: -8.2970124, lng: 115.2361279 },
    jamBuka: "Tidak tercantum",
    jenisFasilitas: "Swalayan",
  },
  {
    jenis: "facility",
    id: "facility-pelaga-09",
    slug: "rsud-suwiti",
    desa: "pelaga",
    nama: "RSUD Suwiti",
    deskripsi: "Rumah sakit umum daerah di kawasan Pelaga, buka 24 jam.",
    koordinat: { lat: -8.2939025, lng: 115.2252115 },
    jamBuka: "24 jam",
    jenisFasilitas: "Rumah Sakit",
  },
  {
    jenis: "facility",
    id: "facility-belok-sidan-03",
    slug: "puskesmas-pembantu-bon",
    desa: "belok-sidan",
    nama: "Puskesmas Pembantu BON",
    deskripsi: "Puskesmas pembantu di Banjar Bon, Belok/Sidan.",
    koordinat: { lat: -8.2511111, lng: 115.2372847 },
    jamBuka: "Tidak tercantum",
    jenisFasilitas: "Puskesmas",
  },
  {
    jenis: "facility",
    id: "facility-pelaga-10",
    slug: "puskesmas-petang-2",
    desa: "pelaga",
    nama: "Puskesmas Petang 2",
    deskripsi: "Puskesmas kecamatan di kawasan Pelaga, terdaftar sebagai 'Pukesmas Petang II'.",
    koordinat: { lat: -8.2953375, lng: 115.2258902 },
    jamBuka: "07.30 - 14.00 WITA (Jumat 07.00-13.00; Sabtu 07.30-13.30; Minggu tutup)",
    jenisFasilitas: "Puskesmas",
  },
  {
    jenis: "facility",
    id: "facility-belok-sidan-04",
    slug: "puskesmas-pembantu-desa-belok-sidan",
    desa: "belok-sidan",
    nama: "Puskesmas Pembantu Desa Belok/Sidan",
    deskripsi:
      "Puskesmas pembantu di Belok/Sidan, bersebelahan dengan Kantor Desa Belok/Sidan.",
    koordinat: { lat: -8.285484, lng: 115.2412792 },
    jamBuka: "Tidak tercantum",
    jenisFasilitas: "Puskesmas",
  },
  {
    jenis: "facility",
    id: "facility-pelaga-11",
    slug: "express-ananda-laundry",
    desa: "pelaga",
    nama: "Express Ananda Laundry",
    deskripsi: "Layanan laundry di kawasan Pelaga.",
    koordinat: { lat: -8.3256317, lng: 115.2218688 },
    jamBuka: "08.30 - 18.30 WITA",
    jenisFasilitas: "Laundry",
  },
  {
    jenis: "facility",
    id: "facility-pelaga-12",
    slug: "wahyu-laundry",
    desa: "pelaga",
    nama: "Wahyu Laundry",
    deskripsi: "Layanan laundry di kawasan Pelaga.",
    koordinat: { lat: -8.2948692, lng: 115.2268394 },
    jamBuka: "08.00 - 19.00 WITA",
    jenisFasilitas: "Laundry",
  },
  {
    jenis: "facility",
    id: "facility-belok-sidan-05",
    slug: "bagus-ag-laundry",
    desa: "belok-sidan",
    nama: "Bagus Ag Laundry",
    deskripsi: "Layanan laundry di kawasan Belok/Sidan.",
    koordinat: { lat: -8.2946397, lng: 115.2388393 },
    jamBuka: "09.00 - 19.00 WITA",
    jenisFasilitas: "Laundry",
  },
  {
    jenis: "facility",
    id: "facility-belok-sidan-06",
    slug: "pondok-pak-ria-sari-rejeki-laundry",
    desa: "belok-sidan",
    nama: "Pondok Pak Ria (Sari Rejeki Laundry)",
    deskripsi:
      "Layanan laundry di kawasan Belok/Sidan — Google Maps mengategorikannya juga sebagai penginapan, kemungkinan properti berfungsi ganda.",
    koordinat: { lat: -8.2574847, lng: 115.228275 },
    jamBuka: "Tidak tercantum",
    jenisFasilitas: "Laundry",
  },
  {
    jenis: "facility",
    id: "facility-pelaga-13",
    slug: "bengkel-pande-auto-service",
    desa: "pelaga",
    nama: "Bengkel Pande Auto Service",
    deskripsi: "Bengkel servis kendaraan di kawasan Pelaga.",
    koordinat: { lat: -8.2981523, lng: 115.235974 },
    jamBuka: "09.00 - 17.00 WITA",
    jenisFasilitas: "Bengkel",
  },
  {
    jenis: "facility",
    id: "facility-pelaga-14",
    slug: "bengkel-rizky-motor",
    desa: "pelaga",
    nama: "Bengkel Rizky Motor",
    deskripsi: "Bengkel motor di kawasan Pelaga.",
    koordinat: { lat: -8.2956165, lng: 115.2230513 },
    jamBuka: "07.00 - 17.00 WITA",
    jenisFasilitas: "Bengkel",
  },
  {
    jenis: "facility",
    id: "facility-pelaga-15",
    slug: "jaya-abadi-motor",
    desa: "pelaga",
    nama: "Jaya Abadi Motor",
    deskripsi: "Bengkel motor di kawasan Pelaga.",
    koordinat: { lat: -8.3297193, lng: 115.2234935 },
    jamBuka: "08.00 - 17.00 WITA",
    jenisFasilitas: "Bengkel",
  },
  {
    jenis: "facility",
    id: "facility-belok-sidan-07",
    slug: "wb-motor",
    desa: "belok-sidan",
    nama: "WB Motor",
    deskripsi: "Bengkel motor di kawasan Belok/Sidan.",
    koordinat: { lat: -8.2850727, lng: 115.2397073 },
    jamBuka: "08.30 - 17.00 WITA",
    jenisFasilitas: "Bengkel",
  },
];

export const lokasiList: Lokasi[] = [
  ...attractionLokasi,
  ...amenitiesLokasi,
  ...accommodationLokasi,
  ...facilityLokasi,
];
