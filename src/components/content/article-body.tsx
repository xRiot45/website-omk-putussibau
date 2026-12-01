// biome-ignore-all lint/suspicious/noArrayIndexKey: article blocks are immutable and never reorder

import Image from "next/image";

import type { ContentBlock } from "@/content/types";

export function ArticleBody({ blocks }: { blocks: readonly ContentBlock[] }) {
  return (
    <div className="space-y-7">
      {blocks.map((block, index) => {
        if (block.type === "paragraph") {
          return (
            <p
              key={index}
              className="text-pretty text-body-lg leading-relaxed text-ink"
            >
              {block.text}
            </p>
          );
        }
        if (block.type === "heading") {
          const Tag = block.level === 2 ? "h2" : "h3";
          return (
            <Tag
              key={index}
              className="pt-5 font-display text-heading-md leading-tight text-forest-800"
            >
              {block.text}
            </Tag>
          );
        }
        if (block.type === "quote") {
          return (
            <blockquote
              key={index}
              className="border-l border-gold py-1 pl-6 font-display text-2xl italic leading-snug text-forest-800"
            >
              <p>{block.text}</p>
              {block.cite ? (
                <footer className="mt-3 font-sans text-body-sm not-italic text-muted">
                  {block.cite}
                </footer>
              ) : null}
            </blockquote>
          );
        }
        if (block.type === "list") {
          const List = block.ordered ? "ol" : "ul";
          return (
            <List
              key={index}
              className={`ml-5 space-y-2 text-body-lg text-ink ${block.ordered ? "list-decimal" : "list-disc"}`}
            >
              {block.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </List>
          );
        }
        return (
          <figure key={index}>
            <Image
              src={block.src}
              alt={block.alt}
              width={block.width}
              height={block.height}
              className="h-auto w-full"
            />
            {block.caption ? (
              <figcaption className="mt-2 text-body-sm text-muted">
                {block.caption}
              </figcaption>
            ) : null}
          </figure>
        );
      })}
    </div>
  );
}
