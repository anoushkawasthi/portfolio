"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Code2, Link, FileDown, ArrowDown, Sparkles } from "lucide-react";
import { Constellation } from "@/components/ui/Constellation";
import { Magnetic } from "@/components/ui/Magnetic";
import { siteConfig } from "@/data/config";
import { scrollToSection } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/useTypingEffect";

function IdentityRotator() {
  const [index, setIndex] = useState(0);
  const reducedMotion = useReducedMotion();
  const identities = siteConfig.identities;

  useEffect(() => {
    if (reducedMotion) return;
    const id = setInterval(
      () => setIndex((i) => (i + 1) % identities.length),
      2200
    );
    return () => clearInterval(id);
  }, [identities.length, reducedMotion]);

  return (
    <span className="relative inline-flex min-w-[8ch] align-bottom">
      <AnimatePresence mode="wait">
        <motion.span
          key={identities[index]}
          className="identity-cursor"
          style={{ color: "var(--text-accent)" }}
          initial={reducedMotion ? false : { y: 18, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={reducedMotion ? undefined : { y: -18, opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          {identities[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

const nameWords = "Anoushka Awasthi".split(" ");

export function Hero() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pt-16"
    >
      <Constellation />

      <div className="section-container relative z-10 py-20">
        <motion.div
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs"
          style={{
            borderColor: "var(--border-color)",
            background: "color-mix(in srgb, var(--bg-secondary) 70%, transparent)",
            color: "var(--text-secondary)",
          }}
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
          </span>
          {siteConfig.availabilityText}
        </motion.div>

        <p
          className="mb-3 font-display text-lg font-medium sm:text-xl"
          style={{ color: "var(--text-accent)" }}
        >
          <span className="wave-hand mr-1">👋</span> hey, I&apos;m
        </p>

        <h1 className="mb-4 font-display text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
          {nameWords.map((word, i) => (
            <motion.span
              key={word}
              className="mr-4 inline-block text-gradient"
              initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.15 + i * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {word}
            </motion.span>
          ))}
        </h1>

        <motion.div
          className="mb-6 font-display text-2xl font-semibold sm:text-3xl lg:text-4xl"
          style={{ color: "var(--text-primary)" }}
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          I build <IdentityRotator />.
        </motion.div>

        <motion.p
          className="mb-10 max-w-xl text-base sm:text-lg"
          style={{ color: "var(--text-secondary)" }}
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75, duration: 0.6 }}
        >
          {siteConfig.heroLine}
        </motion.p>

        <motion.div
          className="flex flex-wrap items-center gap-4"
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.6 }}
        >
          <Magnetic>
            <button
              type="button"
              onClick={() => scrollToSection("projects")}
              className="btn-primary"
              data-cursor-ring
            >
              <Sparkles className="h-4 w-4" />
              Explore my work
            </button>
          </Magnetic>
          <Magnetic>
            <a
              href={siteConfig.resumeUrl}
              download
              className="btn-secondary"
              data-cursor-ring
            >
              <FileDown className="h-4 w-4" />
              Resume
            </a>
          </Magnetic>

          <div className="ml-2 flex items-center gap-1">
            <Magnetic strength={0.5}>
              <a
                href={siteConfig.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-lg p-2 transition-all hover:shadow-[0_0_12px_var(--text-accent)]"
                style={{ color: "var(--text-secondary)" }}
                aria-label="GitHub"
                data-cursor-ring
              >
                <Code2 className="h-5 w-5" />
              </a>
            </Magnetic>
            <Magnetic strength={0.5}>
              <a
                href={siteConfig.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-lg p-2 transition-all hover:shadow-[0_0_12px_var(--text-accent)]"
                style={{ color: "var(--text-secondary)" }}
                aria-label="LinkedIn"
                data-cursor-ring
              >
                <Link className="h-5 w-5" />
              </a>
            </Magnetic>
          </div>
        </motion.div>
      </div>

      <motion.button
        type="button"
        onClick={() => scrollToSection("manifesto")}
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1 font-display text-xs lowercase tracking-wide"
        style={{ color: "var(--text-secondary)" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        aria-label="Scroll to next section"
      >
        have a look
        <ArrowDown className="h-4 w-4 animate-bounce" />
      </motion.button>
    </section>
  );
}
