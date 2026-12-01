import type { NewsArticle } from "@/content/types";
import { STOCK_IMAGES } from "@/data/stock-images";

export const NEWS_ARTICLES: readonly NewsArticle[] = [
  {
    title: "Menjaga Ruang Bertumbuh Bersama",
    slug: "menjaga-ruang-bertumbuh-bersama",
    date: "2026-11-08",
    category: "Kegiatan OMK",
    excerpt:
      "Contoh artikel tentang pentingnya ruang aman bagi orang muda untuk berbagi cerita dan bertumbuh dalam iman.",
    author: "Tim Konten Contoh",
    published: true,
    featured: true,
    cover: STOCK_IMAGES.churchInterior,
    body: [
      {
        type: "paragraph",
        text: "Ini adalah artikel contoh untuk pratinjau desain. Teks ini tidak menggambarkan kegiatan nyata OMK Putussibau.",
      },
      {
        type: "heading",
        level: 2,
        text: "Ruang untuk berhenti sejenak",
      },
      {
        type: "paragraph",
        text: "Contoh isi artikel ini membayangkan sebuah ruang sederhana untuk saling mendengar. Tidak ada agenda besar, hanya percakapan yang cukup tenang untuk menyebut hal-hal kecil dengan jujur.",
      },
      {
        type: "quote",
        text: "Ruang yang aman tidak selalu berupa tempat. Kadang ia lahir dari cara kita mendengar.",
      },
    ],
  },
  {
    title: "Belajar Melayani dari Hal Kecil",
    slug: "belajar-melayani-dari-hal-kecil",
    date: "2026-10-18",
    category: "Pelayanan sosial",
    excerpt:
      "Contoh artikel tentang pelayanan sederhana yang dimulai dari kepedulian sehari-hari.",
    author: "Tim Konten Contoh",
    published: true,
    cover: STOCK_IMAGES.river,
    body: [
      {
        type: "paragraph",
        text: "Ini adalah artikel contoh untuk pratinjau desain. Teks ini tidak menggambarkan kegiatan nyata OMK Putussibau.",
      },
      {
        type: "heading",
        level: 2,
        text: "Mulai dari yang paling dekat",
      },
      {
        type: "paragraph",
        text: "Contoh isi artikel ini membayangkan pelayanan yang tumbuh dari kebiasaan kecil. Menyapa, membantu, dan hadir tanpa menunggu kesempatan besar adalah latihan yang sama.",
      },
      {
        type: "quote",
        text: "Pelayanan tidak selalu dimulai dengan program. Ia sering dimulai dengan perhatian.",
      },
    ],
  },
  {
    title: "Doa yang Tidak Selesai",
    slug: "doa-yang-tidak-selesai",
    date: "2026-09-27",
    category: "Spiritualitas",
    excerpt:
      "Contoh artikel tentang doa sebagai percakapan yang terus berlanjut di luar ruang ibadah.",
    author: "Tim Konten Contoh",
    published: true,
    cover: STOCK_IMAGES.mistyMountains,
    body: [
      {
        type: "paragraph",
        text: "Ini adalah artikel contoh untuk pratinjau desain. Teks ini tidak menggambarkan kegiatan nyata OMK Putussibau.",
      },
      {
        type: "heading",
        level: 2,
        text: "Percakapan yang berlanjut",
      },
      {
        type: "paragraph",
        text: "Contoh isi artikel ini membayangkan doa sebagai percakapan yang tidak berhenti ketika ibadah selesai. Ia berlanjut dalam pekerjaan, pertemuan, dan keputusan kecil sepanjang hari.",
      },
      {
        type: "quote",
        text: "Doa yang tidak selesai mengingatkan kita bahwa hidup juga tempat berbicara dengan Tuhan.",
      },
    ],
  },
];
