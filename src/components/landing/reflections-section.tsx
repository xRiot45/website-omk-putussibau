import Link from "next/link";

import { SampleBadge } from "@/components/landing/sample-badge";
import { SectionHeading } from "@/components/landing/section-heading";
import { Container } from "@/components/ui/container";
import type { ReflectionSummary } from "@/content/types";
import { LANDING } from "@/data/landing";
import { formatDate } from "@/lib/date";

export function ReflectionsSection({
  reflections,
}: {
  reflections: readonly ReflectionSummary[];
}) {
  if (reflections.length === 0) return null;

  return (
    <section id="renungan" className="bg-paper py-24 lg:py-32">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              title={LANDING.reflections.title}
              lead={LANDING.reflections.lead}
            />
            <div className="mt-8">
              <SampleBadge />
            </div>
          </div>

          <div className="lg:col-span-7">
            {reflections.map((reflection, index) => (
              <article
                key={reflection.slug}
                className="border-t border-line py-8 first:pt-0 last:pb-0"
              >
                <div className="grid gap-5 sm:grid-cols-[4rem_minmax(0,1fr)]">
                  <span
                    aria-hidden="true"
                    className="font-display text-4xl leading-none text-forest-800"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs uppercase tracking-[0.14em] text-muted">
                      <span className="text-forest-800">
                        {reflection.category}
                      </span>
                      <time dateTime={reflection.date}>
                        {formatDate(reflection.date)}
                      </time>
                    </div>
                    <h3 className="mt-3 text-balance font-display text-3xl font-light leading-tight text-forest-800">
                      <Link
                        href={`/spiritualitas/${reflection.slug}/`}
                        className="inline py-1 underline decoration-transparent underline-offset-[6px] transition-colors duration-200 hover:decoration-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
                      >
                        {reflection.title}
                      </Link>
                    </h3>
                    <p className="mt-4 max-w-2xl text-pretty text-body-md leading-relaxed text-muted">
                      {reflection.excerpt}
                    </p>
                    <div className="mt-5 flex flex-wrap items-center gap-5">
                      <Link
                        href={`/spiritualitas/${reflection.slug}/`}
                        className="inline-flex min-h-11 items-center text-sm font-semibold text-forest-800 underline decoration-gold underline-offset-[6px] hover:text-forest focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
                      >
                        Baca renungan
                      </Link>
                      <SampleBadge />
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
