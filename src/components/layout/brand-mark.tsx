import Image from "next/image";
import Link from "next/link";

type BrandMarkProps = {
  onNavigate?: () => void;
};

export function BrandMark({ onNavigate }: BrandMarkProps) {
  return (
    <Link
      href="/"
      onClick={onNavigate}
      aria-label="OMK Santo Yohanes Berchmans, Beranda"
      className="flex min-w-0 items-center gap-3 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-omk-green"
    >
      <Image
        src="/assets/logo-128.png"
        alt=""
        width={56}
        height={56}
        priority
        className="size-12 shrink-0 lg:size-14"
      />
      <span className="min-w-0 font-display text-base leading-tight text-foreground sm:text-lg md:text-xl">
        OMK Santo Yohanes Berchmans
      </span>
    </Link>
  );
}
