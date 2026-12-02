import { ORGANIZATION } from "@/data/organization";
import { STOCK_IMAGES } from "@/data/stock-images";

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
      "Kami adalah komunitas Orang Muda Katolik Paroki HSPMTB Putussibau yang bertumbuh dalam iman, persaudaraan, dan pelayanan untuk menghadirkan kasih Kristus bagi sesama.",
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
      "Orang Muda Katolik (OMK) Paroki HSPMTB Putussibau merupakan wadah bagi kaum muda untuk bertumbuh dalam iman, mempererat persaudaraan, dan mengembangkan talenta. Melalui berbagai kegiatan gerejawi dan sosial, kami mengambil bagian dalam kehidupan Gereja serta menghadirkan nilai-nilai Kristiani di tengah masyarakat.",
    ],
    pullQuote:
      "Apa pun juga yang kamu perbuat, perbuatlah dengan segenap hatimu seperti untuk Tuhan dan bukan untuk manusia.",
    pullQuoteReference: "Kolose 3:23",
  },
  visionMission: {
    vision:
      "Menjadi komunitas Orang Muda Katolik yang beriman teguh, berkarakter Kristiani, bersatu dalam persaudaraan, serta aktif mengambil bagian dalam kehidupan Gereja dan masyarakat.",
    mission: [
      {
        title: "Bertumbuh dalam Iman",
        body: "Mengembangkan kehidupan rohani melalui doa, pendalaman iman, serta keterlibatan aktif dalam kehidupan menggereja.",
      },
      {
        title: "Membangun Persaudaraan",
        body: "Mempererat hubungan antaranggota melalui kebersamaan, komunikasi, dan semangat saling mendukung.",
      },
      {
        title: "Mengembangkan Potensi",
        body: "Menjadi ruang bagi kaum muda untuk mengembangkan bakat, kreativitas, kepemimpinan, dan kemampuan diri.",
      },
      {
        title: "Menghadirkan Pelayanan",
        body: "Mengambil bagian dalam pelayanan Gereja serta kegiatan sosial yang membawa manfaat bagi sesama.",
      },
      {
        title: "Menjadi Terang bagi Sesama",
        body: "Menghidupi nilai kasih, toleransi, kepedulian, dan persaudaraan dalam kehidupan bermasyarakat.",
      },
    ],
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
      {
        year: "1865",
        title: "Beatifikasi",
        body: "Oleh Paus Pius IX.",
      },
      { year: "1888", title: "Dikanonisasi", body: "Oleh Paus Leo XIII." },
    ],
    imageSource: {
      label: "Rijksmuseum, CC0",
      href: STOCK_IMAGES.saintBerchmans.source,
    },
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
  },
  gallery: {
    eyebrow: "Galeri",
    title: "Suasana yang menyimpan cerita.",
  },
  join: {
    title: "Cara Bergabung ke OMK Putussibau",
    requirementsLabel: "Persyaratan",
    requirements: [
      {
        label: "Umat Katolik",
        body: "Sudah dibaptis atau diterima dalam Gereja Katolik.",
      },
      {
        label: "Status",
        body: "Belum menikah (lajang).",
      },
      {
        label: "Keterlibatan",
        body: "Bersedia mengikuti kegiatan pembinaan, pelayanan, dan kebersamaan di lingkungan, stasi, atau paroki.",
      },
    ],
    stepsLabel: "Cara bergabung",
    steps: [
      {
        title: "Hubungi pengurus OMK",
        body: "Lewat akun Instagram resmi OMK Putussibau.",
      },
      {
        title: "Datang ke pastoran",
        body: "Paroki Hati Santa Maria Perawan Tak Bernoda Putussibau, setiap selesai Misa Sabtu sore.",
      },
    ],
    action: {
      label: "Hubungi lewat Instagram",
      href: ORGANIZATION.instagram.url,
    },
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
    bibleNote:
      "Kutipan Alkitab: Alkitab Deuterokanonika (TB), © Lembaga Alkitab Indonesia.",
  },
} as const;
