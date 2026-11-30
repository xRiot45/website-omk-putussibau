import type { Metadata } from "next";

import { PagePlaceholder } from "@/components/ui/page-placeholder";

export const metadata: Metadata = {
  title: "Galeri",
};

export default function GaleriPage() {
  return (
    <PagePlaceholder
      title="Galeri"
      message="Materi halaman ini sedang disiapkan."
      action={{ label: "Kembali ke Beranda", href: "/" }}
    />
  );
}
