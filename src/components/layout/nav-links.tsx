"use client";

import Link from "next/link";

import { LANDING_NAV } from "@/data/navigation";

type NavLinksProps = {
  variant: "desktop" | "mobile";
  onNavigate?: () => void;
};

export function NavLinks({ variant, onNavigate }: NavLinksProps) {
  const isDesktop = variant === "desktop";

  return (
    <ul
      className={
        isDesktop ? "flex items-center gap-5 xl:gap-6" : "flex flex-col"
      }
    >
      {LANDING_NAV.map((item) => (
        <li key={item.id}>
          <Link
            href={`/${item.hash}`}
            onClick={onNavigate}
            className={
              isDesktop
                ? "flex min-h-11 items-center text-[11px] uppercase tracking-[0.16em] text-ivory/75 transition-colors duration-200 hover:text-gold-light focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-light"
                : "flex min-h-16 items-center border-b border-ivory/10 font-display text-3xl text-ivory transition-colors duration-200 hover:text-gold-light focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-light"
            }
          >
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
