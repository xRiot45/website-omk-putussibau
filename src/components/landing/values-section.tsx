import { Cross, HandHeart, Sun, Users } from "lucide-react";

import { SectionHeading } from "@/components/landing/section-heading";
import { Container } from "@/components/ui/container";
import { LANDING } from "@/data/landing";

const icons = {
  cross: Cross,
  users: Users,
  "hand-heart": HandHeart,
  sun: Sun,
} as const;

export function ValuesSection() {
  return (
    <section id="nilai" className="bg-forest py-24 text-ivory lg:py-32">
      <Container>
        <SectionHeading tone="dark" title={LANDING.values.title} />

        <div className="mt-14 border-t border-ivory/15">
          {LANDING.values.items.map((value) => {
            const Icon = icons[value.icon];

            return (
              <div
                key={value.title}
                className="group grid gap-4 border-b border-ivory/15 py-8 transition-colors duration-300 hover:bg-ivory/[0.03] lg:grid-cols-12 lg:items-center lg:gap-6"
              >
                <span className="font-display text-lg text-gold lg:col-span-1">
                  {value.number}
                </span>
                <span className="text-gold lg:col-span-1">
                  <Icon
                    aria-hidden="true"
                    className="size-7"
                    strokeWidth={1.5}
                  />
                </span>
                <h3 className="font-display text-2xl font-light leading-tight text-ivory transition-colors duration-300 group-hover:text-gold-light lg:col-span-3">
                  {value.title}
                </h3>
                <p className="max-w-2xl text-body-md leading-relaxed text-ivory/70 lg:col-span-7">
                  {value.description}
                </p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
