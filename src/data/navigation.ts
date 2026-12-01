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

export const LANDING_NAV = [
  { id: "tentang", label: "Tentang", hash: "#tentang" },
  { id: "nilai", label: "Nilai", hash: "#nilai" },
  { id: "kegiatan", label: "Kegiatan", hash: "#kegiatan" },
  { id: "galeri", label: "Galeri", hash: "#galeri" },
  { id: "cerita", label: "Cerita", hash: "#cerita" },
  { id: "renungan", label: "Renungan", hash: "#renungan" },
  { id: "kontak", label: "Kontak", hash: "#kontak" },
] as const;
