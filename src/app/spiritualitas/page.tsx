import type { Metadata } from "next";

import { ReflectionArchive } from "@/components/spiritualitas/reflection-archive";
import { Container } from "@/components/ui/container";
import { EmptyState } from "@/components/ui/empty-state";
import { PageIntro } from "@/components/ui/page-intro";
import { REFLECTIONS } from "@/content/reflections";
import { createPageMetadata } from "@/lib/metadata";
import {
  getPublishedReflections,
  getReflectionCategories,
  toReflectionSummary,
} from "@/lib/reflections";

export const metadata: Metadata = createPageMetadata({
  title: "Spiritualitas",
  description:
    "Renungan, refleksi, dan inspirasi iman untuk orang muda Katolik.",
  path: "/spiritualitas/",
});

export default function SpiritualitasPage() {
  const reflections = getPublishedReflections(REFLECTIONS);
  const categories = getReflectionCategories(reflections);
  const summaries = reflections.map(toReflectionSummary);

  return (
    <>
      <PageIntro
        eyebrow="OMK Santo Yohanes Berchmans"
        title="Spiritualitas"
        lead="Renungan, refleksi, dan inspirasi iman untuk orang muda Katolik."
      />
      {reflections.length === 0 ? (
        <EmptyState
          title="Belum ada renungan"
          message="Renungan dan refleksi akan tampil di sini setelah ditinjau dan disiapkan."
          action={{ label: "Kembali ke Beranda", href: "/" }}
        />
      ) : (
        <section className="pb-12 sm:pb-16">
          <Container>
            <ReflectionArchive
              reflections={summaries}
              categories={categories}
            />
          </Container>
        </section>
      )}
    </>
  );
}
