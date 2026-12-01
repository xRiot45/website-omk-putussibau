"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image, { type StaticImageData } from "next/image";
import { useRef } from "react";

import type { StockImage } from "@/data/stock-images";
import { useReducedMotionSafe } from "@/lib/use-reduced-motion";

type ParallaxImageProps = {
  image: StaticImageData | StockImage;
  alt: string;
  className?: string;
  sizes: string;
  priority?: boolean;
  strength?: number;
};

export function ParallaxImage({
  image,
  alt,
  className = "",
  sizes,
  priority = false,
  strength = 48,
}: ParallaxImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotionSafe();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [strength, -strength]);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`.trim()}>
      <motion.div
        style={reduce ? undefined : { y }}
        className="absolute inset-0 scale-110"
      >
        <Image
          src={image.src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover"
        />
      </motion.div>
    </div>
  );
}
