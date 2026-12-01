import type { Activity } from "@/content/types";
import { STOCK_IMAGES } from "@/data/stock-images";

export const ACTIVITIES: readonly Activity[] = [
  {
    title: "Malam Doa Orang Muda",
    date: "2026-11-15",
    category: "Spiritualitas",
    excerpt:
      "Contoh kegiatan untuk pratinjau desain. Malam doa sederhana dengan ruang hening dan pujian.",
    published: true,
    cover: STOCK_IMAGES.churchInterior,
  },
  {
    title: "Kerja Bakti Lingkungan",
    date: "2026-10-11",
    category: "Pelayanan",
    excerpt:
      "Contoh kegiatan untuk pratinjau desain. Kerja bakti bersama warga di lingkungan sekitar.",
    published: true,
    cover: STOCK_IMAGES.river,
  },
  {
    title: "Diskusi Iman dan Persaudaraan",
    date: "2026-09-20",
    category: "Persaudaraan",
    excerpt:
      "Contoh kegiatan untuk pratinjau desain. Diskusi terbuka tentang iman, pertanyaan, dan hidup bersama.",
    published: true,
    cover: STOCK_IMAGES.forestBridge,
  },
];
