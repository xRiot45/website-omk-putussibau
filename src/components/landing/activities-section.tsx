"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { SampleBadge } from "@/components/landing/sample-badge";
import { SectionHeading } from "@/components/landing/section-heading";
import { Container } from "@/components/ui/container";
import type { Activity } from "@/content/types";
import { LANDING } from "@/data/landing";
import { formatDate } from "@/lib/date";

function ActivityFeature({
  activity,
  index,
  className = "",
  imageClassName = "aspect-[3/2]",
}: {
  activity: Activity;
  index: number;
  className?: string;
  imageClassName?: string;
}) {
  return (
    <article className={className}>
      <div
        className={`group relative overflow-hidden bg-forest ${imageClassName}`.trim()}
      >
        {activity.cover ? (
          <Image
            src={activity.cover.src}
            alt={activity.cover.alt}
            fill
            sizes="(min-width: 1024px) 34rem, (min-width: 768px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        ) : null}
        <span
          aria-hidden="true"
          className="absolute left-0 top-0 bg-forest/90 px-3 py-2 font-display text-sm text-gold"
        >
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-1 text-xs uppercase tracking-[0.14em] text-muted">
        <span className="text-forest-800">{activity.category}</span>
        {activity.date ? (
          <time dateTime={activity.date}>{formatDate(activity.date)}</time>
        ) : null}
      </div>
      <h3 className="mt-3 text-balance font-display text-2xl font-light leading-tight text-forest-800">
        {activity.title}
      </h3>
      <p className="mt-3 max-w-xl text-pretty text-body-md leading-relaxed text-muted">
        {activity.excerpt}
      </p>
      <div className="mt-5">
        <SampleBadge />
      </div>
    </article>
  );
}

function PinnedActivities({ activities }: { activities: readonly Activity[] }) {
  const pinnedRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const { scrollYProgress } = useScroll({
    target: pinnedRef,
    offset: ["start start", "end end"],
  });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const measure = () => {
      setDistance(Math.max(0, track.scrollWidth - window.innerWidth + 96));
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    window.addEventListener("resize", measure);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  return (
    <div ref={pinnedRef} className="activities-pinned relative h-[300vh]">
      <div className="sticky top-28 flex h-[calc(100svh-7rem)] flex-col justify-center overflow-hidden">
        <Container>
          <SectionHeading
            title={LANDING.activities.title}
            lead={LANDING.activities.lead}
          />
        </Container>

        <div className="mt-12 overflow-hidden">
          <motion.div
            ref={trackRef}
            style={{ x }}
            className="flex w-max gap-8 px-5 will-change-transform sm:px-8 lg:px-12 2xl:px-16"
          >
            {activities.map((activity, index) => (
              <ActivityFeature
                key={activity.title}
                activity={activity}
                index={index}
                className="w-[min(34rem,72vw)] shrink-0"
                imageClassName="h-[clamp(14rem,32vh,23rem)]"
              />
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}

function StackedActivities({
  activities,
}: {
  activities: readonly Activity[];
}) {
  return (
    <div className="activities-stacked py-24 lg:py-32">
      <Container>
        <SectionHeading
          title={LANDING.activities.title}
          lead={LANDING.activities.lead}
        />
        <div className="mt-12 grid gap-12 md:grid-cols-2 lg:grid-cols-3">
          {activities.map((activity, index) => (
            <ActivityFeature
              key={activity.title}
              activity={activity}
              index={index}
            />
          ))}
        </div>
      </Container>
    </div>
  );
}

export function ActivitiesSection({
  activities,
}: {
  activities: readonly Activity[];
}) {
  if (activities.length === 0) return null;

  return (
    <section id="kegiatan" className="bg-paper">
      <PinnedActivities activities={activities} />
      <StackedActivities activities={activities} />
    </section>
  );
}
