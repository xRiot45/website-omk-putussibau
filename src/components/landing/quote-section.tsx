import Image from "next/image";

import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { LANDING } from "@/data/landing";
import { STOCK_IMAGES } from "@/data/stock-images";

export function QuoteSection() {
  return (
    <section className="relative min-h-[70svh] overflow-hidden bg-forest">
      <Image
        src={STOCK_IMAGES.nightMountains.src}
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-forest/85" />
      <div className="relative z-10 flex min-h-[70svh] items-center py-24">
        <Container>
          <Reveal className="max-w-5xl">
            <p className="text-sm tracking-[0.16em] text-gold">
              {LANDING.quote.label}
            </p>
            <blockquote className="mt-7 text-balance font-display text-display-xl font-light italic leading-[1.05] text-ivory">
              {LANDING.quote.text}
            </blockquote>
            <div aria-hidden="true" className="mt-8 h-px w-24 bg-gold" />
          </Reveal>
        </Container>
      </div>
    </section>
  );
}
