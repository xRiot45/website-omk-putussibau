import { LANDING } from "@/data/landing";

function MarqueeRow({ hidden = false }: { hidden?: boolean }) {
  return (
    <div
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-center gap-8 pr-8"
    >
      {LANDING.manifesto.map((item) => (
        <div key={item} className="flex items-center gap-8">
          <span className="whitespace-nowrap font-display text-sm uppercase tracking-[0.24em] text-gold-light">
            {item}
          </span>
          <span aria-hidden="true" className="size-1 bg-gold/70" />
        </div>
      ))}
    </div>
  );
}

export function ManifestoMarquee() {
  return (
    <section
      aria-label="Manifesto komunitas"
      className="overflow-hidden border-y border-gold/25 bg-forest py-4"
    >
      <p className="sr-only">{LANDING.manifesto.join(", ")}</p>
      <div
        aria-hidden="true"
        className="flex w-max motion-safe:animate-marquee"
      >
        <MarqueeRow hidden />
        <MarqueeRow hidden />
      </div>
    </section>
  );
}
