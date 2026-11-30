import Image from "next/image";

import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { HOME_CONTENT } from "@/data/home";

export function HomeHero() {
  const { hero } = HOME_CONTENT;

  return (
    <section className="py-14 sm:py-20 lg:py-24">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14">
          <div>
            <p className="text-body-sm font-medium text-omk-green">
              {hero.eyebrow}
            </p>
            <h1 className="mt-3 font-display text-display-xl text-foreground">
              {hero.title}
            </h1>
            <p className="mt-6 max-w-xl text-body-lg text-muted">
              {hero.description}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href={hero.primaryAction.href} variant="primary">
                {hero.primaryAction.label}
              </ButtonLink>
              <ButtonLink href={hero.secondaryAction.href} variant="secondary">
                {hero.secondaryAction.label}
              </ButtonLink>
            </div>
          </div>

          <div className="relative mx-auto aspect-[700/475] w-full max-w-2xl overflow-hidden rounded-lg border border-border bg-surface lg:max-w-none">
            <Image
              src={hero.image.src}
              alt={hero.image.alt}
              width={hero.image.width}
              height={hero.image.height}
              loading="eager"
              fetchPriority="high"
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
