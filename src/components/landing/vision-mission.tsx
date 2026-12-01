import { SampleBadge } from "@/components/landing/sample-badge";
import { LANDING } from "@/data/landing";

export function VisionMission() {
  return (
    <div className="mt-16 bg-forest p-8 text-ivory lg:p-12">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h3 className="font-display text-3xl font-light text-ivory">
          Visi &amp; Misi
        </h3>
        <SampleBadge tone="dark" label={LANDING.visionMission.badge} />
      </div>

      <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <h4 className="text-xs uppercase tracking-[0.16em] text-gold">
            Visi
          </h4>
          <p className="mt-4 max-w-md font-display text-2xl font-light italic leading-snug text-ivory">
            {LANDING.visionMission.vision}
          </p>
        </div>

        <div className="lg:col-span-7">
          <h4 className="text-xs uppercase tracking-[0.16em] text-gold">
            Misi
          </h4>
          <ol className="mt-4">
            {LANDING.visionMission.mission.map((item, index) => (
              <li
                key={item}
                className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-4 border-t border-ivory/15 py-4 first:border-t-0 first:pt-0 last:pb-0"
              >
                <span
                  aria-hidden="true"
                  className="font-display text-xl leading-none text-gold-light"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-body-md leading-relaxed text-ivory/75">
                  {item}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <p className="mt-8 text-xs leading-relaxed text-ivory/50">
        {LANDING.visionMission.note}
      </p>
    </div>
  );
}
