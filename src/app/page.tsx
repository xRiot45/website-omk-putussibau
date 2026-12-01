import type { Metadata } from "next";

import { AboutSection } from "@/components/landing/about-section";
import { LandingHero } from "@/components/landing/landing-hero";
import { ManifestoMarquee } from "@/components/landing/manifesto-marquee";
import { ValuesSection } from "@/components/landing/values-section";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "OMK Santo Yohanes Berchmans Putussibau",
  description:
    "Pratinjau desain landing OMK Santo Yohanes Berchmans Putussibau.",
  path: "/",
  absoluteTitle: true,
});

export default function Home() {
  return (
    <>
      <LandingHero />
      <ManifestoMarquee />
      <AboutSection />
      <ValuesSection />
    </>
  );
}
