import { ArrowUpRight } from "lucide-react";

import {
  ChurchInteriorArt,
  IhsMark,
} from "@/components/landing/join-illustration";
import { SectionHeading } from "@/components/landing/section-heading";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { LANDING } from "@/data/landing";

export function JoinSection() {
  return (
    <section id="gabung" className="bg-ivory py-24 lg:py-32">
      <Container>
        <SectionHeading
          title={LANDING.join.title}
          titleClassName="break-words"
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <div className="min-w-0 lg:col-span-5">
            <h3 className="text-xs uppercase tracking-[0.16em] text-forest-800">
              {LANDING.join.requirementsLabel}
            </h3>
            <ul className="mt-6 border-t border-line">
              {LANDING.join.requirements.map((item, index) => (
                <li
                  key={item.label}
                  className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-4 border-b border-line py-5"
                >
                  <span
                    aria-hidden="true"
                    className="font-display text-xl leading-none text-forest-800"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>
                    <span className="block break-words font-semibold text-forest-800">
                      {item.label}
                    </span>
                    <span className="mt-1 block break-words text-body-md leading-relaxed text-muted">
                      {item.body}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0 bg-forest p-8 text-ivory lg:col-span-7 lg:p-10">
            <h3 className="break-words font-display text-3xl font-light text-ivory">
              {LANDING.join.stepsLabel}
            </h3>

            <div className="mt-5 flex justify-center">
              <IhsMark className="size-12 text-gold-light" />
            </div>
            <ChurchInteriorArt className="mt-4 w-full text-gold-light/90" />

            <div className="mt-6">
              {LANDING.join.steps.map((step, index) => (
                <div key={step.title}>
                  {index === 1 ? (
                    <p className="flex items-center gap-4 py-4 text-xs tracking-[0.16em] text-gold-light">
                      <span
                        aria-hidden="true"
                        className="h-px flex-1 bg-ivory/15"
                      />
                      atau
                      <span
                        aria-hidden="true"
                        className="h-px flex-1 bg-ivory/15"
                      />
                    </p>
                  ) : null}
                  <div className="border-t border-ivory/15 pt-5">
                    <p className="text-xs uppercase tracking-[0.16em] text-gold">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <h4 className="mt-2 break-words font-display text-2xl font-light text-ivory">
                      {step.title}
                    </h4>
                    <p className="mt-2 max-w-2xl break-words text-body-md leading-relaxed text-ivory/75">
                      {step.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <ButtonLink
                href={LANDING.join.action.href}
                className="w-full text-center focus-visible:outline-gold-light sm:w-auto"
              >
                <span className="min-w-0 break-words">
                  {LANDING.join.action.label}
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="ml-2 size-4 shrink-0"
                  strokeWidth={1.5}
                />
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
