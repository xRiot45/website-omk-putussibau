"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { useRef } from "react";

import { ParallaxImage } from "@/components/motion/parallax-image";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { LANDING } from "@/data/landing";
import { ORGANIZATION } from "@/data/organization";
import { STOCK_IMAGES } from "@/data/stock-images";

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 32 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] },
  },
};

export function LandingHero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  return (
    <section
      ref={ref}
      className="relative min-h-[100svh] overflow-hidden bg-forest"
    >
      <motion.div
        className="absolute inset-0"
        initial={reduce ? false : { scale: 1.06 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <ParallaxImage
          image={STOCK_IMAGES.forestLight}
          sizes="100vw"
          priority
          strength={64}
          className="h-full w-full"
        />
      </motion.div>
      <div className="absolute inset-0 bg-forest/55" />
      <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/35 to-forest/10" />

      <div className="relative z-10 flex min-h-[100svh] flex-col justify-end pb-8 pt-40">
        <Container>
          <motion.div
            variants={container}
            initial={reduce ? false : "hidden"}
            animate={reduce ? undefined : "show"}
            className="max-w-5xl"
          >
            <motion.h1
              variants={item}
              className="text-balance font-display text-display-hero font-light leading-[0.98] tracking-[-0.035em] text-ivory"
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
            </motion.h1>
            <motion.p
              variants={item}
              className="mt-7 max-w-xl text-pretty text-body-lg leading-relaxed text-ivory/80 sm:text-xl"
            >
              {LANDING.hero.description}
            </motion.p>
            <motion.div variants={item} className="mt-9 flex flex-wrap gap-3">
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
            </motion.div>
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.9 }}
            className="mt-14 flex flex-wrap items-end justify-between gap-5 border-t border-ivory/20 pt-5 sm:mt-20"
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
                className="block h-px w-10 bg-gold transition-[width] duration-300 group-hover:w-16"
              />
              <ArrowDown aria-hidden="true" className="size-4" />
            </a>
          </motion.div>
        </Container>
      </div>
    </section>
  );
}
