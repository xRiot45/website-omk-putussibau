// biome-ignore-all lint/suspicious/noArrayIndexKey: article blocks are immutable and never reorder

import Image from "next/image";

import type { ContentBlock } from "@/content/types";

export function ArticleBody({ blocks }: { blocks: readonly ContentBlock[] }) {
  return (
    <div className="space-y-6">
      {blocks.map((block, index) => {
        if (block.type === "paragraph") {
          return (
            <p key={index} className="text-body-lg text-foreground">
              {block.text}
            </p>
          );
        }
        if (block.type === "heading") {
          const Tag = block.level === 2 ? "h2" : "h3";
          return (
            <Tag
              key={index}
              className="pt-4 font-display text-heading-md text-foreground"
            >
              {block.text}
            </Tag>
          );
        }
        if (block.type === "quote") {
          return (
            <blockquote
              key={index}
              className="border-l-2 border-omk-green pl-5 text-body-lg text-foreground italic"
            >
              <p>{block.text}</p>
              {block.cite ? (
                <footer className="mt-2 text-body-sm text-muted not-italic">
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
              className={`ml-5 space-y-2 text-body-lg text-foreground ${block.ordered ? "list-decimal" : "list-disc"}`}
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
              className="h-auto w-full rounded-lg border border-border"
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
