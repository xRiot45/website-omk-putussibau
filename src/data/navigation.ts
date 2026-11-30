export type NavItem = {
  label: string;
  href: string;
};

export const NAV_ITEMS = [
  { label: "Beranda", href: "/" },
  { label: "Tentang Kami", href: "/tentang-kami/" },
  { label: "Kegiatan", href: "/kegiatan/" },
  { label: "Berita", href: "/berita/" },
  { label: "Galeri", href: "/galeri/" },
  { label: "Spiritualitas", href: "/spiritualitas/" },
  { label: "Kontak", href: "/kontak/" },
] as const satisfies readonly NavItem[];
