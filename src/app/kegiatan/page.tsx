import type { Metadata } from "next";

import { PagePlaceholder } from "@/components/ui/page-placeholder";

export const metadata: Metadata = {
  title: "Kegiatan",
};

export default function KegiatanPage() {
  return (
    <PagePlaceholder
      title="Kegiatan"
      message="Materi halaman ini sedang disiapkan."
      action={{ label: "Kembali ke Beranda", href: "/" }}
    />
  );
}
