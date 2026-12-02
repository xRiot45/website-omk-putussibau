"use client";

import { useEffect, useRef } from "react";

import { useReducedMotionSafe } from "@/lib/use-reduced-motion";

export function SaintTimelineRule({ index }: { index: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotionSafe();

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (reduce) {
      element.dataset.animate = "play";
      return;
    }

    element.dataset.animate = "prepare";

    if (!("IntersectionObserver" in window)) {
      element.dataset.animate = "play";
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          element.dataset.animate = "play";
          observer.disconnect();
        }
      },
      { threshold: 0.4 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [reduce]);

  return (
    <span
      ref={ref}
      aria-hidden="true"
      data-animate="idle"
      style={{ animationDelay: `${index * 0.1}s` }}
      className="saint-timeline-rule mb-4 block h-px origin-left bg-gold/60"
    />
  );
}
