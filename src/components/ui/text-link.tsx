import Link from "next/link";
import type { ReactNode } from "react";

type TextLinkProps = {
  href: string;
  children: ReactNode;
  tone?: "default" | "inverse";
  className?: string;
};

const base =
  "font-semibold underline decoration-1 underline-offset-[6px] transition-colors duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-4";

const tones = {
  default:
    "text-forest-800 decoration-gold hover:text-forest hover:decoration-forest focus-visible:outline-forest",
  inverse:
    "text-ivory decoration-gold/60 hover:text-gold-light hover:decoration-gold-light focus-visible:outline-gold-light",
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
