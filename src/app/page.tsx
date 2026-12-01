import type { Metadata } from "next";

import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "OMK Santo Yohanes Berchmans Putussibau",
  description:
    "Website komunitas OMK Santo Yohanes Berchmans, Putussibau, Kapuas Hulu.",
  path: "/",
  absoluteTitle: true,
});

import { HomeClosingCta } from "@/components/home/home-closing-cta";
import { HomeHero } from "@/components/home/home-hero";
import { HomeIntro } from "@/components/home/home-intro";

export default function Home() {
  return (
    <>
      <HomeHero />
      <HomeIntro />
      <HomeClosingCta />
    </>
  );
}
