import Link from "next/link";
import type { ReactNode } from "react";

type TextLinkProps = {
  href: string;
  children: ReactNode;
  tone?: "default" | "inverse";
  className?: string;
};

const base =
  "font-medium underline underline-offset-4 transition-colors duration-150 ease-out focus-visible:outline-2 focus-visible:outline-offset-4";

const tones = {
  default:
    "text-omk-green decoration-omk-green/40 hover:text-omk-green-dark hover:decoration-omk-green-dark focus-visible:outline-omk-green",
  inverse:
    "text-surface-green decoration-white/40 hover:text-omk-yellow hover:decoration-omk-yellow focus-visible:outline-omk-yellow",
};

export function TextLink({
  href,
  children,
  tone = "default",
  className = "",
}: TextLinkProps) {
  const classes = `${base} ${tones[tone]} ${className}`.trim();

  if (href.startsWith("http")) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
