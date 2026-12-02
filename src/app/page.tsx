import type { Metadata } from "next";

import { AboutSection } from "@/components/landing/about-section";
import { ActivitiesSection } from "@/components/landing/activities-section";
import { GallerySection } from "@/components/landing/gallery-section";
import { InstagramSection } from "@/components/landing/instagram-section";
import { JoinSection } from "@/components/landing/join-section";
import { LandingHero } from "@/components/landing/landing-hero";
import { ManifestoMarquee } from "@/components/landing/manifesto-marquee";
import { QuoteSection } from "@/components/landing/quote-section";
import { SaintSection } from "@/components/landing/saint-section";
import { ValuesSection } from "@/components/landing/values-section";
import { ACTIVITIES } from "@/content/activities";
import { GALLERY_ALBUMS } from "@/content/gallery";
import { ORGANIZATION } from "@/data/organization";
import { getPublishedActivities } from "@/lib/content";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "OMK Santo Yohanes Berchmans Putussibau",
  description: ORGANIZATION.description,
  path: "/",
  absoluteTitle: true,
});

export default function Home() {
  const activities = getPublishedActivities(ACTIVITIES);
  const album = GALLERY_ALBUMS.find(
    (item) => item.slug === "galeri-kegiatan" && item.published,
  );
  const galleryPhotos = album?.photos ?? [];

  return (
    <>
      <LandingHero />
      <ManifestoMarquee />
      <AboutSection />
      <SaintSection />
      <ValuesSection />
      <ActivitiesSection activities={activities} />
      {album ? <GallerySection album={album} /> : null}
      <JoinSection />
      <QuoteSection />
      <InstagramSection photos={galleryPhotos.slice(0, 3)} />
    </>
  );
}
