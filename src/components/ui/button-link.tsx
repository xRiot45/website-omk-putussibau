import Link from "next/link";
import type { ReactNode } from "react";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "accent";
  className?: string;
};

const base =
  "inline-flex min-h-12 items-center justify-center rounded-none px-6 text-xs font-semibold uppercase tracking-[0.12em] transition-colors duration-200 ease-out active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-4";

const variants = {
  primary:
    "bg-gold text-forest hover:bg-gold-light focus-visible:outline-forest",
  secondary:
    "border border-ivory/60 bg-transparent text-ivory hover:bg-ivory/10 focus-visible:outline-gold-light",
  accent:
    "bg-gold text-forest hover:bg-gold-light focus-visible:outline-forest",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
}: ButtonLinkProps) {
  const classes = `${base} ${variants[variant]} ${className}`.trim();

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
