import type { Metadata } from "next";

import { AboutSection } from "@/components/landing/about-section";
import { ActivitiesSection } from "@/components/landing/activities-section";
import { GallerySection } from "@/components/landing/gallery-section";
import { InstagramSection } from "@/components/landing/instagram-section";
import { LandingHero } from "@/components/landing/landing-hero";
import { ManifestoMarquee } from "@/components/landing/manifesto-marquee";
import { QuoteSection } from "@/components/landing/quote-section";
import { ReflectionsSection } from "@/components/landing/reflections-section";
import { StoriesSection } from "@/components/landing/stories-section";
import { ValuesSection } from "@/components/landing/values-section";
import { ACTIVITIES } from "@/content/activities";
import { GALLERY_ALBUMS } from "@/content/gallery";
import { NEWS_ARTICLES } from "@/content/news";
import { REFLECTIONS } from "@/content/reflections";
import {
  getPublishedActivities,
  getPublishedNews,
  toNewsSummary,
} from "@/lib/content";
import { createPageMetadata } from "@/lib/metadata";
import {
  getPublishedReflections,
  toReflectionSummary,
} from "@/lib/reflections";

export const metadata: Metadata = createPageMetadata({
  title: "OMK Santo Yohanes Berchmans Putussibau",
  description:
    "Pratinjau desain landing OMK Santo Yohanes Berchmans Putussibau.",
  path: "/",
  absoluteTitle: true,
});

export default function Home() {
  const articles = getPublishedNews(NEWS_ARTICLES).map(toNewsSummary);
  const reflections =
    getPublishedReflections(REFLECTIONS).map(toReflectionSummary);
  const activities = getPublishedActivities(ACTIVITIES);
  const album = GALLERY_ALBUMS.find(
    (item) => item.slug === "galeri-contoh" && item.published,
  );

  return (
    <>
      <LandingHero />
      <ManifestoMarquee />
      <AboutSection />
      <ValuesSection />
      <ActivitiesSection activities={activities} />
      {album ? <GallerySection album={album} /> : null}
      <StoriesSection articles={articles} />
      <ReflectionsSection reflections={reflections} />
      <QuoteSection />
      <InstagramSection />
    </>
  );
}
