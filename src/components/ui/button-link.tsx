import Link from "next/link";
import type { ReactNode } from "react";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "accent";
  className?: string;
};

const base =
  "inline-flex min-h-11 items-center justify-center rounded-md px-5 text-sm font-semibold transition-[background-color,border-color,color,transform] duration-150 ease-out active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2";

const variants = {
  primary:
    "bg-omk-green text-white hover:bg-omk-green-dark focus-visible:outline-omk-green",
  secondary:
    "border border-omk-green bg-transparent text-omk-green hover:border-omk-green-dark hover:bg-surface-green hover:text-omk-green-dark focus-visible:outline-omk-green",
  accent:
    "bg-omk-yellow text-omk-green-deep hover:bg-omk-yellow/90 focus-visible:outline-white",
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
