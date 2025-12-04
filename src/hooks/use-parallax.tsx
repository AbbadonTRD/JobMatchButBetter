"use client";

import { useScroll, useTransform, MotionValue } from "framer-motion";
import { useRef } from "react";

interface UseParallaxOptions {
  speed?: number;
  direction?: "up" | "down";
  offset?: ["start" | "end" | "center", "start" | "end" | "center"];
}

export function useParallax(options: UseParallaxOptions = {}) {
  const { speed = 0.5, direction = "up", offset = ["start", "end"] } = options;
  const ref = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: [`${offset[0]} end`, `${offset[1]} start`],
  });

  const multiplier = direction === "up" ? -1 : 1;
  const y = useTransform(scrollYProgress, [0, 1], [0, 100 * speed * multiplier]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.6, 1, 0.6]);

  return { ref, y, opacity, scrollYProgress };
}

// Simple parallax for inline use
export function useSimpleParallax(speed: number = 50): MotionValue<number> {
  const { scrollY } = useScroll();
  return useTransform(scrollY, [0, 1000], [0, speed]);
}
