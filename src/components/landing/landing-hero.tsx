import { ArrowDown } from "lucide-react";

import { ParallaxImage } from "@/components/motion/parallax-image";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { LANDING } from "@/data/landing";
import { ORGANIZATION } from "@/data/organization";
import HeroSectionImage from "../../../public/assets/hero-section-2.webp";

export function LandingHero() {
  return (
    <section className="relative min-h-svh overflow-hidden bg-forest">
      <div className="hero-image-in absolute inset-0">
        <ParallaxImage
          image={HeroSectionImage}
          alt="Anggota OMK berfoto bersama di depan altar gereja."
          sizes="100vw"
          priority
          strength={64}
          className="h-full w-full"
        />
      </div>
      <div className="absolute inset-0 bg-forest/55" />
      <div className="absolute inset-0 bg-linear-to-t from-forest via-forest/35 to-forest/10" />

      <div className="relative z-10 flex min-h-svh flex-col justify-end pb-8 pt-60">
        <Container>
          <div className="max-w-5xl">
            <h1
              className="hero-copy-item text-balance font-display text-display-hero font-medium leading-[0.98] tracking-[-0.035em] text-ivory"
              style={{ animationDelay: "0.15s" }}
            >
              {LANDING.hero.title.map((segment, index) =>
                segment.accent ? (
                  <em
                    key={`${segment.text}-${index}`}
                    className="font-light italic text-gold-light"
                  >
                    {segment.text}
                  </em>
                ) : (
                  <span key={`${segment.text}-${index}`}>{segment.text}</span>
                ),
              )}
            </h1>
            <p
              className="hero-copy-item mt-7 max-w-2xl text-pretty text-body-md leading-relaxed text-ivory/80 sm:text-lg"
              style={{ animationDelay: "0.3s" }}
            >
              {LANDING.hero.description}
            </p>
            <div
              className="hero-copy-item mt-9 flex flex-wrap gap-3"
              style={{ animationDelay: "0.45s" }}
            >
              <ButtonLink
                href={LANDING.hero.primaryAction.href}
                className="ring-gold-light ring-offset-4 ring-offset-forest focus-visible:ring-2"
              >
                {LANDING.hero.primaryAction.label}
              </ButtonLink>
              <ButtonLink
                href={LANDING.hero.secondaryAction.href}
                variant="secondary"
              >
                {LANDING.hero.secondaryAction.label}
              </ButtonLink>
            </div>
          </div>

          <div
            className="hero-copy-item mt-14 flex flex-wrap items-end justify-between gap-5 border-t border-ivory/20 pt-5 sm:mt-20"
            style={{ animationDelay: "0.8s" }}
          >
            <p className="text-sm text-ivory/60">
              {ORGANIZATION.shortLocation}
            </p>
            <a
              href="#tentang"
              className="group inline-flex min-h-11 items-center gap-3 text-xs uppercase tracking-[0.16em] text-ivory/70 transition-colors duration-200 hover:text-gold-light focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-light"
            >
              {LANDING.hero.scrollLabel}
              <span
                aria-hidden="true"
                className="block h-px w-10 origin-left bg-gold transition-transform duration-300 group-hover:scale-x-150"
              />
              <ArrowDown aria-hidden="true" className="size-4" />
            </a>
          </div>
        </Container>
      </div>
    </section>
  );
}
