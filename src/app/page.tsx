import type { Metadata } from "next";

import { LandingHero } from "@/components/landing/landing-hero";
import { ManifestoMarquee } from "@/components/landing/manifesto-marquee";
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
    </>
  );
}
