import { ORGANIZATION } from "@/data/organization";

export const HOME_CONTENT = {
  hero: {
    eyebrow: ORGANIZATION.shortLocation,
    title: ORGANIZATION.name,
    description: ORGANIZATION.description,
    primaryAction: { label: "Kenali Kami", href: "/tentang-kami/" },
    secondaryAction: { label: "Jelajahi Kegiatan", href: "/kegiatan/" },
    image: {
      src: "/assets/hero-kapuas-bridge.webp",
      alt: "Jembatan di atas Sungai Kapuas di Putussibau.",
      width: 700,
      height: 475,
    },
  },
  intro: {
    eyebrow: "Tentang komunitas",
    title: "Komunitas orang muda Katolik di Putussibau",
    body: "Website ini menjadi ruang informasi kegiatan, dokumentasi, dan karya komunitas.",
    link: { label: "Baca Tentang Kami", href: "/tentang-kami/" },
  },
  closing: {
    title: "Ikuti kabar komunitas",
    body: "Kabar kegiatan dan dokumentasi terbaru dibagikan melalui Instagram resmi OMK Putussibau.",
    action: {
      label: "Buka Instagram OMK Putussibau",
      href: ORGANIZATION.instagram.url,
    },
  },
} as const;
