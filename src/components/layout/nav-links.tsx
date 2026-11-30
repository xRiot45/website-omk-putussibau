"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { NAV_ITEMS } from "@/data/navigation";
import { isActivePath } from "@/lib/navigation";

type NavLinksProps = {
  variant: "desktop" | "mobile";
  onNavigate?: () => void;
};

export function NavLinks({ variant, onNavigate }: NavLinksProps) {
  const pathname = usePathname();
  const isDesktop = variant === "desktop";

  return (
    <ul
      className={
        isDesktop ? "flex items-center gap-5 xl:gap-7" : "flex flex-col"
      }
    >
      {NAV_ITEMS.map((item) => {
        const active = isActivePath(pathname, item.href);

        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              onClick={onNavigate}
              className={
                isDesktop
                  ? `relative flex min-h-11 items-center py-2 text-sm font-medium transition-colors duration-150 ease-out hover:text-omk-green focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-omk-green after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 after:bg-omk-green after:transition-opacity after:duration-150 ${
                      active
                        ? "text-omk-green after:opacity-100"
                        : "text-foreground after:opacity-0 hover:after:opacity-100"
                    }`
                  : `flex min-h-14 items-center border-b border-border text-lg font-medium transition-colors duration-150 ease-out hover:text-omk-green focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-omk-green ${
                      active
                        ? "text-omk-green shadow-[inset_0_-2px_0_var(--color-omk-green)]"
                        : "text-foreground"
                    }`
              }
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
