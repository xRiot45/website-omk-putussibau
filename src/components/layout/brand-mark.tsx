import Image from "next/image";
import Link from "next/link";

import { ORGANIZATION } from "@/data/organization";

type BrandMarkProps = {
  onNavigate?: () => void;
};

export function BrandMark({ onNavigate }: BrandMarkProps) {
  return (
    <Link
      href="/"
      onClick={onNavigate}
      aria-label={`${ORGANIZATION.name}, Beranda`}
      className="flex min-h-11 min-w-0 items-center gap-3 text-ivory transition-colors duration-200 hover:text-gold-light focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-light"
    >
      <Image
        src="/assets/logo-128.png"
        alt=""
        width={56}
        height={56}
        priority
        className="size-10 shrink-0 lg:size-11"
      />
      <span className="min-w-0 truncate font-display text-base leading-tight sm:text-lg">
        <span className="sm:hidden">OMK Putussibau</span>
        <span className="hidden sm:inline">{ORGANIZATION.name}</span>
      </span>
    </Link>
  );
}
