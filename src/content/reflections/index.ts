import type { Reflection } from "@/content/types";
import { STOCK_IMAGES } from "@/data/stock-images";

export const REFLECTIONS: readonly Reflection[] = [
  {
    title: "Iman yang Tumbuh dalam Diam",
    slug: "iman-yang-tumbuh-dalam-diam",
    date: "2026-11-22",
    category: "Renungan",
    excerpt:
      "Contoh renungan tentang iman yang tidak selalu terlihat, tetapi terus dirawat dalam diam.",
    author: "Tim Konten Contoh",
    reviewedBy: "Tim Konten Contoh",
    reviewedAt: "2026-11-23",
    published: true,
    cover: STOCK_IMAGES.bible,
    body: [
      {
        type: "paragraph",
        text: "Ini adalah artikel contoh untuk pratinjau desain. Teks ini tidak menggambarkan kegiatan nyata OMK Putussibau.",
      },
      {
        type: "heading",
        level: 2,
        text: "Yang tumbuh tanpa suara",
      },
      {
        type: "paragraph",
        text: "Contoh isi renungan ini membayangkan iman yang bertumbuh perlahan. Ia tidak selalu terlihat dalam peristiwa besar, tetapi hadir dalam kesetiaan yang kecil dan berulang.",
      },
      {
        type: "quote",
        text: "Tidak semua pertumbuhan bisa didengar. Ada yang terjadi dalam diam, dan tetap nyata.",
      },
    ],
  },
  {
    title: "Berjalan Bersama dalam Pertanyaan",
    slug: "berjalan-bersama-dalam-pertanyaan",
    date: "2026-10-05",
    category: "Refleksi iman",
    excerpt:
      "Contoh renungan tentang pertanyaan iman yang lebih baik dibawa bersama daripada disimpan sendiri.",
    author: "Tim Konten Contoh",
    reviewedBy: "Tim Konten Contoh",
    reviewedAt: "2026-10-06",
    published: true,
    cover: STOCK_IMAGES.nightMountains,
    body: [
      {
        type: "paragraph",
        text: "Ini adalah artikel contoh untuk pratinjau desain. Teks ini tidak menggambarkan kegiatan nyata OMK Putussibau.",
      },
      {
        type: "heading",
        level: 2,
        text: "Pertanyaan sebagai teman perjalanan",
      },
      {
        type: "paragraph",
        text: "Contoh isi renungan ini membayangkan pertanyaan iman sebagai bagian dari perjalanan. Pertanyaan tidak selalu harus segera dijawab, tetapi ia perlu dibawa bersama orang lain.",
      },
      {
        type: "quote",
        text: "Berjalan bersama tidak berarti selalu sepakat. Ia berarti tetap tinggal ketika jawaban belum ditemukan.",
      },
    ],
  },
];
