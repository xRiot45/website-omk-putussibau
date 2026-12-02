"use client";

import { useEffect, useRef } from "react";

import { useReducedMotionSafe } from "@/lib/use-reduced-motion";

export function IhsMark({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 64 64"
      className={`ihs-mark ${className}`.trim()}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path className="art-path" pathLength="1" d="M32 5v10M26.5 10h11" />
      <path
        className="art-path"
        pathLength="1"
        d="M22 20l-3-4M42 20l3-4M18 26h28"
      />
      <text
        x="32"
        y="43"
        textAnchor="middle"
        fill="currentColor"
        stroke="none"
        fontFamily="var(--font-fraunces), Georgia, serif"
        fontSize="16"
        letterSpacing="1.5"
      >
        IHS
      </text>
      <path
        className="art-path"
        pathLength="1"
        d="M17 50h30M13 55h38M21 60h22"
      />
    </svg>
  );
}

export function ChurchInteriorArt({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 640 260"
      className={`join-art ${className}`.trim()}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <g>
        <path className="art-path" pathLength="1" d="M28 18v230M612 18v230" />
        <path className="art-path" pathLength="1" d="M28 248h584" />
        <path
          className="art-path"
          pathLength="1"
          d="M28 18l240 70M612 18l-240 70"
        />
        <path className="art-path" pathLength="1" d="M268 88h104v62H268z" />
        <path className="art-path" pathLength="1" d="M268 88q52-10 104 0" />
        <path
          className="art-path"
          pathLength="1"
          d="M28 48q152 20 240 48M612 48q-152 20-240 48"
        />
        <path
          className="art-path"
          pathLength="1"
          d="M28 78q148 12 240 34M612 78q-148 12-240 34"
        />
        <path className="art-path" pathLength="1" d="M320 18v70" />
        <ellipse
          className="art-path"
          pathLength="1"
          cx="320"
          cy="42"
          rx="15"
          ry="8"
        />
        <ellipse
          className="art-path"
          pathLength="1"
          cx="320"
          cy="66"
          rx="9"
          ry="5"
        />
      </g>

      <g>
        <path
          className="art-path"
          pathLength="1"
          d="M44 70q22-16 44 0v76H44z"
        />
        <path className="art-path" pathLength="1" d="M66 54v92M44 108h44" />
        <path
          className="art-path"
          pathLength="1"
          d="M116 80q18-12 36 0v62h-36z"
        />
        <path className="art-path" pathLength="1" d="M134 68v74M116 111h36" />
        <path
          className="art-path"
          pathLength="1"
          d="M174 88q14-9 28 0v48h-28z"
        />
        <path className="art-path" pathLength="1" d="M188 79v57M174 112h28" />

        <path
          className="art-path"
          pathLength="1"
          d="M596 70q-22-16-44 0v76h44z"
        />
        <path className="art-path" pathLength="1" d="M574 54v92M552 108h44" />
        <path
          className="art-path"
          pathLength="1"
          d="M524 80q-18-12-36 0v62h36z"
        />
        <path className="art-path" pathLength="1" d="M506 68v74M488 111h36" />
        <path
          className="art-path"
          pathLength="1"
          d="M466 88q-14-9-28 0v48h28z"
        />
        <path className="art-path" pathLength="1" d="M452 79v57M438 112h28" />
      </g>

      <g>
        <path className="art-path" pathLength="1" d="M320 66v38M308 82h24" />
        <path
          className="art-path"
          pathLength="1"
          d="M280 116h80v6h-80zM286 122h68v20h-68z"
        />
        <path className="art-path" pathLength="1" d="M292 142v8M348 142v8" />
        <path
          className="art-path"
          pathLength="1"
          d="M294 116v-18M346 116v-18"
        />
        <path
          className="art-path"
          pathLength="1"
          d="M294 98q-3-4 0-7q3 3 0 7M346 98q-3-4 0-7q3 3 0 7"
        />
      </g>

      <g>
        <path
          className="art-path"
          pathLength="1"
          d="M248 250L300 150M392 250l-54-100"
        />
        <path
          className="art-path"
          pathLength="1"
          d="M250 238q37-7 51-13M390 238q-37-7-51-13"
        />
        <path
          className="art-path"
          pathLength="1"
          d="M42 182l204-18M38 200l210-20M32 224l216-24M28 248l220-30"
        />
        <path
          className="art-path"
          pathLength="1"
          d="M598 182l-204-18M602 200l-210-20M608 224l-216-24M612 248l-220-30"
        />
        <path
          className="art-path"
          pathLength="1"
          d="M68 184v14M122 179v14M176 174v14M230 169v14"
        />
        <path
          className="art-path"
          pathLength="1"
          d="M58 203v14M112 197v14M166 191v14M220 185v14"
        />
        <path
          className="art-path"
          pathLength="1"
          d="M46 226v14M100 219v14M154 212v14M208 205v14"
        />
        <path
          className="art-path"
          pathLength="1"
          d="M572 184v14M518 179v14M464 174v14M410 169v14"
        />
        <path
          className="art-path"
          pathLength="1"
          d="M582 203v14M528 197v14M474 191v14M420 185v14"
        />
        <path
          className="art-path"
          pathLength="1"
          d="M594 226v14M540 219v14M486 212v14M432 205v14"
        />
      </g>

      <g className="art-figure">
        <circle cx="305" cy="189" r="4.5" />
        <path pathLength="1" d="M296 197q9-5 18 0l3 29h-24z" />
        <path pathLength="1" d="M305 197v29" />
        <circle cx="337" cy="192" r="4" />
        <path pathLength="1" d="M329 199q8-4 16 0l2.5 26h-21z" />
        <path pathLength="1" d="M337 199v26" />
      </g>
    </svg>
  );
}

export function JoinIllustration({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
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
      { rootMargin: "0px 0px -10% 0px", threshold: 0.2 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [reduce]);

  return (
    <div
      ref={ref}
      data-animate="idle"
      className={`join-illustration ${className}`.trim()}
    >
      <div className="flex justify-center">
        <IhsMark className="size-12 text-gold-light" />
      </div>
      <ChurchInteriorArt className="mt-4 w-full text-gold-light/90" />
    </div>
  );
}
