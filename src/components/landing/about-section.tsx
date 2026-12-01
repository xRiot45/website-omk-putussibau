import { ArrowUpRight, MapPin } from "lucide-react";

import { SampleBadge } from "@/components/landing/sample-badge";
import { SectionHeading } from "@/components/landing/section-heading";
import { VisionMission } from "@/components/landing/vision-mission";
import { ParallaxImage } from "@/components/motion/parallax-image";
import { Container } from "@/components/ui/container";
import { TextLink } from "@/components/ui/text-link";
import { LANDING } from "@/data/landing";
import { ORGANIZATION } from "@/data/organization";
import { STOCK_IMAGES } from "@/data/stock-images";

export function AboutSection() {
  return (
    <section id="tentang" className="bg-ivory py-24 lg:py-32">
      <Container>
        <div className="grid items-start gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="relative lg:col-span-6">
            <div
              aria-hidden="true"
              className="absolute -inset-2 translate-x-2 translate-y-2 border border-gold/40"
            />
            <ParallaxImage
              image={STOCK_IMAGES.bridgeKapuas}
              sizes="(min-width: 1024px) 46vw, 100vw"
              className="aspect-[4/3] w-full"
            />
          </div>

          <div className="lg:col-span-6">
            <SectionHeading title={LANDING.about.title} />
            <div className="mt-7 space-y-5">
              {LANDING.about.body.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-pretty text-body-lg leading-relaxed text-muted"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <blockquote className="mt-9 border-l border-gold pl-6 font-display text-2xl italic leading-snug text-forest-800">
              {LANDING.about.pullQuote}
              <footer className="mt-3 font-sans text-sm not-italic text-muted">
                <p>{LANDING.about.pullQuoteReference}</p>
                <p className="mt-1 text-xs">{LANDING.quote.attribution}</p>
              </footer>
            </blockquote>

            <div className="mt-10 bg-forest p-7 text-ivory">
              <div className="flex items-start gap-3">
                <MapPin
                  aria-hidden="true"
                  className="mt-0.5 size-4 shrink-0 text-gold"
                  strokeWidth={1.5}
                />
                <p className="text-sm leading-relaxed text-ivory/75">
                  {ORGANIZATION.location}
                </p>
              </div>
              <div className="mt-5">
                <TextLink
                  href={ORGANIZATION.instagram.url}
                  tone="inverse"
                  className="inline-flex min-h-11 items-center gap-2 text-sm"
                >
                  {ORGANIZATION.instagram.handle}
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4"
                    strokeWidth={1.5}
                  />
                </TextLink>
              </div>
              <div className="mt-6 border-t border-ivory/15 pt-4">
                <SampleBadge tone="dark" />
                <p className="mt-3 text-xs leading-relaxed text-ivory/55">
                  {LANDING.about.note}
                </p>
              </div>
            </div>
          </div>
        </div>

        <VisionMission />
      </Container>
    </section>
  );
}
