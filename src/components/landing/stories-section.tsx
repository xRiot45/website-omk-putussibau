import Image from "next/image";
import Link from "next/link";

import { SampleBadge } from "@/components/landing/sample-badge";
import { SectionHeading } from "@/components/landing/section-heading";
import { Container } from "@/components/ui/container";
import type { NewsSummary } from "@/content/types";
import { LANDING } from "@/data/landing";
import { formatDate } from "@/lib/date";

function StoryMeta({ article }: { article: NewsSummary }) {
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs uppercase tracking-[0.14em] text-muted">
      <span className="text-forest-800">{article.category}</span>
      <time dateTime={article.date}>{formatDate(article.date)}</time>
    </div>
  );
}

export function StoriesSection({
  articles,
}: {
  articles: readonly NewsSummary[];
}) {
  const [lead, ...rest] = articles;
  if (!lead) return null;

  return (
    <section id="cerita" className="bg-ivory py-24 lg:py-32">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            title={LANDING.stories.title}
            lead={LANDING.stories.lead}
          />
          <SampleBadge />
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-10">
          <article className="lg:col-span-7">
            <Link
              href={`/berita/${lead.slug}/`}
              className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
            >
              {lead.cover ? (
                <div className="relative aspect-[3/2] overflow-hidden bg-forest">
                  <Image
                    src={lead.cover.src}
                    alt={lead.cover.alt}
                    fill
                    sizes="(min-width: 1024px) 58vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
              ) : null}
              <div className="mt-5">
                <StoryMeta article={lead} />
                <h3 className="mt-3 max-w-2xl text-balance font-display text-3xl font-light leading-tight text-forest-800 group-hover:text-forest sm:text-4xl">
                  {lead.title}
                </h3>
                <p className="mt-4 max-w-xl text-pretty text-body-md leading-relaxed text-muted">
                  {lead.excerpt}
                </p>
                <span className="mt-5 inline-flex min-h-11 items-center text-sm font-semibold text-forest-800 underline decoration-gold underline-offset-[6px]">
                  Baca cerita
                </span>
                <div className="mt-4">
                  <SampleBadge />
                </div>
              </div>
            </Link>
          </article>

          <div className="grid content-start gap-8 lg:col-span-5">
            {rest.map((article) => (
              <article key={article.slug} className="border-t border-line pt-5">
                <Link
                  href={`/berita/${article.slug}/`}
                  className="group grid gap-5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]"
                >
                  {article.cover ? (
                    <div className="relative aspect-[4/3] overflow-hidden bg-forest">
                      <Image
                        src={article.cover.src}
                        alt={article.cover.alt}
                        fill
                        sizes="(min-width: 1024px) 18vw, (min-width: 640px) 35vw, 100vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                  ) : null}
                  <div>
                    <StoryMeta article={article} />
                    <h3 className="mt-3 text-balance font-display text-2xl font-light leading-tight text-forest-800 group-hover:text-forest">
                      {article.title}
                    </h3>
                    <p className="mt-3 line-clamp-3 text-pretty text-body-sm leading-relaxed text-muted">
                      {article.excerpt}
                    </p>
                    <div className="mt-4">
                      <SampleBadge />
                    </div>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
