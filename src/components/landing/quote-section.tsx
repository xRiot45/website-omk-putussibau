import Image from "next/image";

import { Container } from "@/components/ui/container";
import { LANDING } from "@/data/landing";
import QuoteSectionImage from "../../../public/assets/quote-section.webp";

export function QuoteSection() {
  return (
    <section className="relative min-h-[70svh] overflow-hidden bg-forest">
      <Image
        src={QuoteSectionImage}
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-forest/85" />
      <div className="relative z-10 flex min-h-[70svh] items-center py-24">
        <Container>
          <div className="max-w-5xl">
            <p className="text-sm tracking-[0.16em] text-gold">
              {LANDING.quote.label}
            </p>
            <blockquote className="mt-7 text-balance font-display text-display-lg font-light italic leading-[1.05] text-ivory">
              {LANDING.quote.text}
            </blockquote>
            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
              <cite className="not-italic text-gold">
                {LANDING.quote.reference}
              </cite>
              <span className="text-ivory/70">{LANDING.quote.attribution}</span>
            </div>
            <div aria-hidden="true" className="mt-8 h-px w-24 bg-gold" />
          </div>
        </Container>
      </div>
    </section>
  );
}
