import type { Metadata } from "next";

import { PagePlaceholder } from "@/components/ui/page-placeholder";

export const metadata: Metadata = {
  title: "Halaman tidak ditemukan",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <PagePlaceholder
      title="Halaman tidak ditemukan"
      message="Halaman yang Anda cari tidak tersedia atau sudah dipindahkan."
      action={{ label: "Kembali ke Beranda", href: "/" }}
    />
  );
}
