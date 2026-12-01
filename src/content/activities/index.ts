import type { Activity } from "@/content/types";

export const ACTIVITIES: readonly Activity[] = [
  {
    title: "Ekaristi Kaum Muda (EKM)",
    date: "2026-11-26",
    category: "Spiritualitas",
    excerpt:
      "Perayaan Ekaristi yang dipersiapkan khusus oleh dan untuk Orang Muda Katolik sebagai sarana memperdalam iman dan mempererat persaudaraan.",
    published: true,
    cover: {
      src: "/assets/activities/ekm.webp",
      alt: "Poster Ekaristi Kaum Muda Vol. 8 dengan foto bersama peserta di dalam gereja.",
      width: 1080,
      height: 1350,
    },
  },
  {
    title: "Ngumai Temuai",
    date: "2026-03-26",
    category: "Persaudaraan",
    excerpt:
      "Pertemuan dan diskusi bersama pengurus serta anggota OMK untuk berbagi cerita, bertukar pikiran, dan mempererat kebersamaan.",
    published: true,
    cover: {
      src: "/assets/activities/ngumai-temuai.webp",
      alt: "Poster Ngumai Temuai 2 dengan dua foto bersama peserta di halaman dan beranda rumah panjang.",
      width: 1170,
      height: 1170,
    },
  },
  {
    title: "Temu Kangen",
    date: "2026-09-20",
    category: "Persaudaraan",
    excerpt:
      "Pertemuan santai untuk menjalin keakraban dan mempererat persaudaraan antara anggota, pengurus, dan alumni OMK.",
    published: true,
    cover: {
      src: "/assets/activities/temu-kangen.webp",
      alt: "Poster Temu Kangen OMK dengan foto bersama peserta di beranda dan di dalam gereja.",
      width: 1080,
      height: 1350,
    },
  },
];
