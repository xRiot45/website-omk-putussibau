import type { Metadata } from "next";

import { NewsArchive } from "@/components/content/news-archive";
import { Container } from "@/components/ui/container";
import { EmptyState } from "@/components/ui/empty-state";
import { PageIntro } from "@/components/ui/page-intro";
import { NEWS_ARTICLES } from "@/content/news";
import {
  getFeaturedNews,
  getNewsCategories,
  getPublishedNews,
  toNewsSummary,
} from "@/lib/content";

export const metadata: Metadata = {
  title: "Berita",
};

export default function BeritaPage() {
  const articles = getPublishedNews(NEWS_ARTICLES);
  const featured = getFeaturedNews(articles);
  const categories = getNewsCategories(articles);
  const summaries = articles.map(toNewsSummary);

  return (
    <>
      <PageIntro
        eyebrow="Berita"
        title="Berita"
        lead="Kabar dan cerita kegiatan OMK Santo Yohanes Berchmans."
      />
      {articles.length === 0 ? (
        <EmptyState
          title="Belum ada berita"
          message="Berita komunitas akan tampil di sini setelah materinya disiapkan."
          action={{ label: "Kembali ke Beranda", href: "/" }}
        />
      ) : (
        <section className="border-t border-border py-12 sm:py-16">
          <Container>
            <NewsArchive
              articles={summaries}
              categories={categories}
              featuredSlug={featured?.slug}
            />
          </Container>
        </section>
      )}
    </>
  );
}
