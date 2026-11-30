export const HOME_CONTENT = {
  hero: {
    eyebrow: "Putussibau, Kapuas Hulu",
    title: "OMK Santo Yohanes Berchmans",
    description:
      "Komunitas orang muda Katolik di Putussibau, Kapuas Hulu, Kalimantan Barat.",
    primaryAction: { label: "Kenali Kami", href: "/tentang-kami/" },
    secondaryAction: { label: "Jelajahi Kegiatan", href: "/kegiatan/" },
    image: {
      src: "/assets/hero-kapuas-bridge.jpg",
      alt: "Jembatan di atas Sungai Kapuas di Putussibau.",
      width: 700,
      height: 475,
    },
  },
  intro: {
    eyebrow: "Tentang komunitas",
    title: "Komunitas orang muda Katolik di Putussibau",
    body: "OMK Santo Yohanes Berchmans adalah komunitas orang muda Katolik di Putussibau, Kapuas Hulu. Website ini menjadi ruang informasi kegiatan, dokumentasi, dan karya komunitas.",
    link: { label: "Baca Tentang Kami", href: "/tentang-kami/" },
  },
  closing: {
    title: "Ikuti kabar komunitas",
    body: "Kabar kegiatan dan dokumentasi terbaru dibagikan melalui Instagram resmi OMK Putussibau.",
    action: {
      label: "Buka Instagram OMK Putussibau",
      href: "https://www.instagram.com/omkputussibau/",
    },
  },
} as const;
