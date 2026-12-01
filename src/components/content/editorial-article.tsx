import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { ArticleBody } from "@/components/content/article-body";
import { SampleBadge } from "@/components/landing/sample-badge";
import { Container } from "@/components/ui/container";
import type { ContentBlock, CoverImage } from "@/content/types";
import { formatDate } from "@/lib/date";

export type EditorialRelated = {
  title: string;
  href: string;
  category: string;
  date: string;
  cover?: CoverImage;
};

export type EditorialArticleProps = {
  kind: "Berita" | "Renungan";
  title: string;
  excerpt: string;
  category: string;
  date: string;
  author: string;
  cover?: CoverImage;
  body: readonly ContentBlock[];
  backHref: string;
  backLabel: string;
  relatedTitle: string;
  related: readonly EditorialRelated[];
};

export function EditorialArticle({
  kind,
  title,
  excerpt,
  category,
  date,
  author,
  cover,
  body,
  backHref,
  backLabel,
  relatedTitle,
  related,
}: EditorialArticleProps) {
  return (
    <article>
      <header className="bg-forest pt-32 text-ivory lg:pt-40">
        <Container>
          <div className="max-w-4xl">
            <h1 className="max-w-4xl font-display text-display-xl font-light leading-[1.02] text-ivory">
              {title}
            </h1>
            <p className="mt-6 max-w-2xl text-body-lg leading-relaxed text-ivory/75">
              {excerpt}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-ivory/60">
              <SampleBadge tone="dark" />
              <span className="text-gold">{kind}</span>
              <span>{category}</span>
              <time dateTime={date}>{formatDate(date)}</time>
              <span>Oleh {author}</span>
            </div>
          </div>

          {cover ? (
            <div className="mt-12 max-w-5xl">
              <Image
                src={cover.src}
                alt={cover.alt}
                width={cover.width}
                height={cover.height}
                priority
                className="h-auto w-full border border-gold/20 object-cover"
              />
            </div>
          ) : null}
        </Container>
      </header>

      <div className="bg-paper py-16 lg:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="max-w-[68ch] lg:col-span-8">
              <ArticleBody blocks={body} />
              <p className="mt-10 border-t border-line pt-5 text-sm text-muted">
                Konten contoh untuk pratinjau desain.
              </p>
              <Link
                href={backHref}
                className="mt-8 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-forest-800 underline decoration-gold underline-offset-[6px] hover:text-forest focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
              >
                <ArrowLeft aria-hidden="true" className="size-4" />
                {backLabel}
              </Link>
            </div>
          </div>
        </Container>
      </div>

      {related.length > 0 ? (
        <section className="border-t border-line bg-ivory py-16 lg:py-24">
          <Container>
            <h2 className="font-display text-display-lg font-light text-forest-800">
              {relatedTitle}
            </h2>
            <div className="mt-10 grid gap-10 md:grid-cols-2">
              {related.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group grid gap-5 border-t border-line pt-6 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]"
                >
                  {item.cover ? (
                    <div className="relative aspect-[4/3] overflow-hidden bg-forest">
                      <Image
                        src={item.cover.src}
                        alt={item.cover.alt}
                        width={item.cover.width}
                        height={item.cover.height}
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                  ) : null}
                  <div>
                    <p className="text-xs uppercase tracking-[0.14em] text-forest-800">
                      {item.category}
                    </p>
                    <h3 className="mt-3 font-display text-2xl font-light leading-tight text-forest-800 group-hover:text-forest">
                      {item.title}
                    </h3>
                    <time
                      dateTime={item.date}
                      className="mt-3 block text-sm text-muted"
                    >
                      {formatDate(item.date)}
                    </time>
                  </div>
                </Link>
              ))}
            </div>
          </Container>
        </section>
      ) : null}
    </article>
  );
}
