import type { Metadata } from "next";

import { PagePlaceholder } from "@/components/ui/page-placeholder";

export const metadata: Metadata = {
  title: "Kontak",
};

export default function KontakPage() {
  return (
    <PagePlaceholder
      title="Kontak"
      message="Materi halaman ini sedang disiapkan."
      action={{ label: "Kembali ke Beranda", href: "/" }}
    />
  );
}
