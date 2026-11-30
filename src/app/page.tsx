import { PagePlaceholder } from "@/components/ui/page-placeholder";

export default function Home() {
  return (
    <PagePlaceholder
      title="OMK Santo Yohanes Berchmans"
      message="Website komunitas sedang disiapkan. Sementara itu, ikuti kabar kegiatan di Instagram OMK Putussibau."
      action={{
        label: "Buka Instagram OMK Putussibau",
        href: "https://www.instagram.com/omkputussibau/",
      }}
    />
  );
}
