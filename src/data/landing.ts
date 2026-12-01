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
      "OMK Santo Yohanes Berchmans adalah ruang bagi orang muda Katolik di Putussibau untuk berjumpa, berdoa, dan bergerak bersama. Halaman ini adalah pratinjau desain; seluruh kegiatan, tanggal, dan foto di dalamnya adalah contoh.",
      "Kami membayangkan komunitas yang tidak takut bertanya, yang merawat persaudaraan, dan yang belajar melayani dari hal-hal kecil di sekitar.",
    ],
    pullQuote:
      "Apa pun juga yang kamu perbuat, perbuatlah dengan segenap hatimu seperti untuk Tuhan dan bukan untuk manusia.",
    pullQuoteReference: "Kolose 3:23",
    note: "Konten contoh untuk pratinjau desain.",
  },
  visionMission: {
    badge: "Konten contoh",
    vision:
      "Menjadi komunitas orang muda Katolik yang bertumbuh dalam iman, merawat persaudaraan, dan hadir bagi sesama di Putussibau.",
    mission: [
      "Menumbuhkan hidup doa dan kedekatan dengan Sabda Allah.",
      "Membangun persaudaraan yang terbuka dan saling mendengarkan.",
      "Melayani lingkungan sekitar melalui tindakan kecil yang konsisten.",
    ],
    note: "Contoh untuk pratinjau desain.",
  },
  saint: {
    title: "Santo Yohanes Berchmans",
    subtitle: "Orang muda yang setia pada hal kecil.",
    paragraphs: [
      "Yohanes Berchmans lahir di Diest, Belgia, pada 13 Maret 1599. Ia masuk Serikat Yesus pada 24 September 1616 dan wafat di Roma pada 13 Agustus 1621, dalam usia 22 tahun.",
      "Ia dikenal karena kesetiaan pada tugas harian, doa, dan pelayanan sebagai misdinar. Gereja menghormatinya sebagai pelindung misdinar, pelajar, dan orang muda.",
      "Bagi OMK Putussibau, kisahnya menjadi ajakan untuk merawat iman dalam langkah kecil: hadir, melayani, dan setia pada hal yang dipercayakan.",
    ],
    feast: "Pesta 26 November",
    timeline: [
      { year: "1599", title: "Lahir di Diest", body: "Belgia, 13 Maret." },
      {
        year: "1616",
        title: "Masuk Serikat Yesus",
        body: "Novisiat, 24 September.",
      },
      {
        year: "1621",
        title: "Wafat di Roma",
        body: "13 Agustus, usia 22 tahun.",
      },
      { year: "1888", title: "Dikanonisasi", body: "Oleh Paus Leo XIII." },
    ],
    source:
      "Sumber: Catholic Encyclopedia dan Wikipedia. Potret: Rijksmuseum, CC0.",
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
  quote: {
    label: "Sabda untuk Orang Muda",
    text: "Jangan seorangpun menganggap engkau rendah karena engkau muda. Jadilah teladan bagi orang-orang percaya, dalam perkataanmu, dalam tingkah lakumu, dalam kasihmu, dalam kesetiaanmu dan dalam kesucianmu.",
    reference: "1 Timotius 4:12",
    attribution: "Alkitab Deuterokanonika (TB), © Lembaga Alkitab Indonesia",
  },
  instagram: {
    eyebrow: "Instagram",
    title: "Kabar harian ada di sana.",
    lead: "Ikuti akun resmi OMK Putussibau untuk kabar dan dokumentasi.",
    action: { label: "Buka Instagram", href: ORGANIZATION.instagram.url },
  },
  footer: {
    note: "Situs pratinjau desain. Seluruh kegiatan, tanggal, dan foto stok adalah contoh, bukan publikasi resmi komunitas.",
    bibleNote:
      "Kutipan Alkitab: Alkitab Deuterokanonika (TB), © Lembaga Alkitab Indonesia.",
  },
} as const;
