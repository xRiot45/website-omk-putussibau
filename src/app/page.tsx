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
