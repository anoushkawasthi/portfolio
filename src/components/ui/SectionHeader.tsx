"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useTypingEffect";

interface SectionHeaderProps {
  index: string;
  kicker: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeader({
  index,
  kicker,
  title,
  description,
  align = "left",
}: SectionHeaderProps) {
  const reducedMotion = useReducedMotion();
  const centered = align === "center";

  return (
    <div className={`mb-12 ${centered ? "mx-auto max-w-2xl text-center" : ""}`}>
      <div
        className={`mb-3 flex items-center gap-3 ${
          centered ? "justify-center" : ""
        }`}
      >
        <span className="chapter-index">{index}</span>
        <motion.span
          className="h-px"
          style={{ background: "var(--text-accent)" }}
          initial={reducedMotion ? { width: 48 } : { width: 0 }}
          whileInView={{ width: 48 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        />
        <span
          className="text-xs font-medium uppercase tracking-[0.25em]"
          style={{ color: "var(--text-secondary)" }}
        >
          {kicker}
        </span>
      </div>

      <motion.h2
        className="font-display text-3xl font-bold tracking-tight sm:text-4xl"
        style={{ color: "var(--text-primary)" }}
        initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        {title}
      </motion.h2>

      {description && (
        <motion.p
          className={`mt-3 text-sm sm:text-base ${centered ? "mx-auto" : ""} max-w-xl`}
          style={{ color: "var(--text-secondary)" }}
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}
