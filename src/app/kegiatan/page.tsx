import type { Metadata } from "next";

import { ActivityArchive } from "@/components/content/activity-archive";
import { Container } from "@/components/ui/container";
import { EmptyState } from "@/components/ui/empty-state";
import { PageIntro } from "@/components/ui/page-intro";
import { ACTIVITIES } from "@/content/activities";
import { getActivityCategories, getPublishedActivities } from "@/lib/content";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Kegiatan",
  description: "Informasi kegiatan OMK Santo Yohanes Berchmans Putussibau.",
  path: "/kegiatan/",
});

export default function KegiatanPage() {
  const activities = getPublishedActivities(ACTIVITIES);
  const categories = getActivityCategories(activities);

  return (
    <>
      <PageIntro
        eyebrow="OMK Santo Yohanes Berchmans"
        title="Kegiatan"
        lead="Informasi kegiatan OMK Santo Yohanes Berchmans."
      />
      {activities.length === 0 ? (
        <EmptyState
          title="Belum ada kegiatan"
          message="Kegiatan komunitas akan tampil di sini setelah materinya disiapkan."
          action={{ label: "Kembali ke Beranda", href: "/" }}
        />
      ) : (
        <section className="pb-12 sm:pb-16">
          <Container>
            <ActivityArchive activities={activities} categories={categories} />
          </Container>
        </section>
      )}
    </>
  );
}
