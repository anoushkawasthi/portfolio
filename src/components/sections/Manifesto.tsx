"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { siteConfig } from "@/data/config";
import { useReducedMotion } from "@/hooks/useTypingEffect";

function SpotlightWord({
  word,
  emphasis,
  range,
  progress,
}: {
  word: string;
  emphasis: boolean;
  range: [number, number];
  progress: MotionValue<number>;
}) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  const color = useTransform(
    progress,
    range,
    emphasis
      ? ["var(--text-secondary)", "var(--text-accent)"]
      : ["var(--text-secondary)", "var(--text-primary)"]
  );

  return (
    <motion.span style={{ opacity, color }} className="mr-[0.28em] inline-block">
      {word}
    </motion.span>
  );
}

export function Manifesto() {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const words = siteConfig.philosophy.split(" ");

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.45"],
  });

  return (
    <section id="manifesto" className="relative py-32 sm:py-40">
      <div className="section-container">
        <div className="mb-8 flex items-center gap-3">
          <span className="chapter-index">01</span>
          <span className="h-px w-12" style={{ background: "var(--text-accent)" }} />
          <span
            className="text-xs font-medium uppercase tracking-[0.25em]"
            style={{ color: "var(--text-secondary)" }}
          >
            How I work
          </span>
        </div>

        <div ref={ref} className="max-w-4xl">
          <p className="font-display text-3xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
            {reducedMotion
              ? words.map((word, i) => {
                  const emphasis = word
                    .toLowerCase()
                    .includes(siteConfig.philosophyEmphasis);
                  return (
                    <span
                      key={`${word}-${i}`}
                      className="mr-[0.28em] inline-block"
                      style={{
                        color: emphasis
                          ? "var(--text-accent)"
                          : "var(--text-primary)",
                      }}
                    >
                      {word}
                    </span>
                  );
                })
              : words.map((word, i) => {
                  const start = i / words.length;
                  const end = (i + 1.5) / words.length;
                  const emphasis = word
                    .toLowerCase()
                    .includes(siteConfig.philosophyEmphasis);
                  return (
                    <SpotlightWord
                      key={`${word}-${i}`}
                      word={word}
                      emphasis={emphasis}
                      range={[start, Math.min(end, 1)]}
                      progress={scrollYProgress}
                    />
                  );
                })}
          </p>
        </div>

        <motion.p
          className="mt-10 max-w-2xl text-base leading-relaxed sm:text-lg"
          style={{ color: "var(--text-secondary)" }}
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.7 }}
        >
          {siteConfig.philosophyFollowup}
        </motion.p>
      </div>
    </section>
  );
}
