import type { NewsArticle } from "@/content/types";

export const NEWS_ARTICLES: readonly NewsArticle[] = [
  {
    title: "Website komunitas sedang disiapkan",
    slug: "website-komunitas-sedang-disiapkan",
    date: "2026-12-01",
    category: "Pengumuman",
    excerpt:
      "Website komunitas OMK Santo Yohanes Berchmans sedang disiapkan. Beberapa halaman sudah dapat diakses.",
    author: "Pengelola Website",
    published: true,
    featured: true,
    body: [
      {
        type: "paragraph",
        text: "Website komunitas OMK Santo Yohanes Berchmans saat ini sedang disiapkan.",
      },
      {
        type: "paragraph",
        text: "Halaman Beranda, Tentang Kami, dan Kontak sudah tersedia. Informasi kegiatan, dokumentasi, dan konten spiritualitas akan ditambahkan setelah materinya disiapkan.",
      },
    ],
  },
];
