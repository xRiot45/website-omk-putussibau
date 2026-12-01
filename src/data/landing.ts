import { ORGANIZATION } from "@/data/organization";

export const LANDING = {
  hero: {
    eyebrow: "OMK Santo Yohanes Berchmans · Putussibau",
    title: [
      { text: "Bertumbuh dalam ", accent: false },
      { text: "iman", accent: true },
      { text: ", bergerak dalam ", accent: false },
      { text: "pelayanan", accent: true },
      { text: ".", accent: false },
    ],
    description:
      "Ruang bagi orang muda Katolik di Putussibau untuk berdoa, bertumbuh, dan melayani bersama.",
    primaryAction: { label: "Kenali Komunitas", href: "#tentang" },
    secondaryAction: { label: "Lihat Kegiatan", href: "#kegiatan" },
    scrollLabel: "Gulir untuk menjelajah",
  },
  manifesto: [
    "Iman",
    "Persaudaraan",
    "Pelayanan",
    "Keterbukaan",
    "OMK Putussibau",
  ],
  about: {
    eyebrow: "Tentang",
    title: "Komunitas yang bertumbuh dari hal-hal sederhana.",
    body: [
      "OMK Santo Yohanes Berchmans adalah ruang bagi orang muda Katolik di Putussibau untuk berjumpa, berdoa, dan bergerak bersama. Halaman ini adalah pratinjau desain; seluruh cerita di dalamnya adalah contoh.",
      "Kami membayangkan komunitas yang tidak takut bertanya, yang merawat persaudaraan, dan yang belajar melayani dari hal-hal kecil di sekitar.",
    ],
    pullQuote:
      "Iman tidak hanya diwarisi. Ia dirawat, dipertanyakan, dan dihidupkan bersama.",
    note: "Konten contoh untuk pratinjau desain.",
  },
  values: {
    eyebrow: "Nilai",
    title: "Empat arah yang menjaga kami tetap bergerak.",
    items: [
      {
        number: "01",
        icon: "cross",
        title: "Iman",
        description:
          "Berakar pada doa, Kitab Suci, dan perjumpaan yang jujur dengan Tuhan.",
      },
      {
        number: "02",
        icon: "users",
        title: "Persaudaraan",
        description:
          "Merawat ruang aman untuk saling mendengar dan bertumbuh bersama.",
      },
      {
        number: "03",
        icon: "hand-heart",
        title: "Pelayanan",
        description:
          "Hadir bagi lingkungan sekitar melalui tindakan kecil yang konsisten.",
      },
      {
        number: "04",
        icon: "sun",
        title: "Keterbukaan",
        description:
          "Belajar mendengar, bertanya, dan melibatkan mereka yang sering terlewat.",
      },
    ],
  },
  activities: {
    eyebrow: "Kegiatan",
    title: "Hidup komunitas terjadi dalam perjumpaan.",
    lead: "Tiga contoh kegiatan untuk menunjukkan bagaimana halaman ini akan terasa.",
  },
  gallery: {
    eyebrow: "Galeri",
    title: "Suasana yang menyimpan cerita.",
    lead: "Enam foto stok tanpa wajah, dipakai sebagai contoh arah visual.",
  },
  stories: {
    eyebrow: "Cerita",
    title: "Catatan dari perjalanan bersama.",
    lead: "Tiga artikel contoh dengan route detail yang berfungsi.",
  },
  reflections: {
    eyebrow: "Renungan",
    title: "Ruang untuk berhenti dan mendengar.",
    lead: "Dua renungan contoh untuk menunjukkan pengalaman membaca yang tenang.",
  },
  quote: {
    text: "Iman tidak tumbuh dalam ruang yang selalu terang. Ia bertumbuh di tengah pertanyaan, persaudaraan, dan langkah kecil yang setia.",
    label: "Kutipan contoh",
  },
  instagram: {
    eyebrow: "Instagram",
    title: "Kabar harian ada di sana.",
    lead: "Ikuti akun resmi OMK Putussibau untuk kabar dan dokumentasi.",
    action: { label: "Buka Instagram", href: ORGANIZATION.instagram.url },
  },
  footer: {
    note: "Situs pratinjau desain. Seluruh kegiatan, cerita, renungan, tanggal, dan foto stok adalah contoh, bukan publikasi resmi komunitas.",
  },
} as const;
