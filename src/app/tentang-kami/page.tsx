import type { Metadata } from "next";

import { PagePlaceholder } from "@/components/ui/page-placeholder";

export const metadata: Metadata = {
  title: "Tentang Kami",
};

export default function TentangKamiPage() {
  return (
    <PagePlaceholder
      title="Tentang Kami"
      message="Materi halaman ini sedang disiapkan."
      action={{ label: "Kembali ke Beranda", href: "/" }}
    />
  );
}
