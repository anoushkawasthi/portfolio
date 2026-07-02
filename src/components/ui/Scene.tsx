"use client";

import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useReducedMotion } from "@/hooks/useTypingEffect";

interface SceneProps {
  children: ReactNode;
  className?: string;
  /** strength of the parallax drift in px */
  lift?: number;
}

/**
 * Treats a section as a cinematic "scene" with its own scroll-linked
 * timeline: it eases in (opacity + lift) as it enters the viewport and
 * holds steady while in view. Disabled under reduced-motion.
 */
export function Scene({ children, className, lift = 48 }: SceneProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.6, 1], [0.25, 0.9, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [lift, 0]);

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ opacity, y, willChange: "transform, opacity" }}
    >
      {children}
    </motion.div>
  );
}
