import Image from "next/image";
import Link from "next/link";

import type { CoverImage } from "@/content/types";
import { formatDate } from "@/lib/date";

type ArticleCardData = {
  title: string;
  date: string;
  category: string;
  excerpt: string;
  cover?: CoverImage;
};

type ArticleCardProps = {
  article: ArticleCardData;
  href: string;
  featured?: boolean;
  headingLevel?: 2 | 3;
};

export function ArticleCard({
  article,
  href,
  featured = false,
  headingLevel = 2,
}: ArticleCardProps) {
  const Heading = headingLevel === 3 ? "h3" : "h2";

  return (
    <article
      className={`border-t border-border pt-5 ${featured ? "md:col-span-2 lg:col-span-3" : ""}`}
    >
      {article.cover ? (
        <div className="relative mb-4 aspect-[16/9] overflow-hidden rounded-lg border border-border bg-surface">
          <Image
            src={article.cover.src}
            alt={article.cover.alt}
            width={article.cover.width}
            height={article.cover.height}
            sizes="(min-width: 1024px) 60vw, 100vw"
            className="h-full w-full object-cover"
          />
        </div>
      ) : null}
      <div className="flex flex-wrap gap-x-3 text-body-sm">
        <span className="font-medium text-omk-green">{article.category}</span>
        <time dateTime={article.date} className="text-muted">
          {formatDate(article.date)}
        </time>
      </div>
      <Heading
        className={`mt-2 font-display text-foreground ${featured ? "text-heading-lg" : "text-heading-md"}`}
      >
        <Link
          href={href}
          className="inline-flex min-h-11 items-center hover:text-omk-green hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-omk-green"
        >
          {article.title}
        </Link>
      </Heading>
      <p className="mt-2 max-w-2xl text-body-md text-muted">
        {article.excerpt}
      </p>
    </article>
  );
}
