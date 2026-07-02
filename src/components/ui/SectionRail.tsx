"use client";

import { motion } from "framer-motion";
import { sections } from "@/lib/sections";
import { useActiveSection } from "@/hooks/useActiveSection";
import { scrollToSection } from "@/lib/utils";

export function SectionRail() {
  const active = useActiveSection();

  return (
    <nav
      className="resume-print-hide fixed left-6 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-4 xl:flex"
      aria-label="Section navigation"
    >
      {sections.map((s) => {
        const isActive = active === s.id;
        return (
          <button
            key={s.id}
            type="button"
            onClick={() => scrollToSection(s.id)}
            className="group flex items-center gap-3"
            aria-label={`Go to ${s.label}`}
            aria-current={isActive ? "true" : undefined}
          >
            <span
              className="relative flex h-2 w-2 items-center justify-center"
            >
              <motion.span
                className="block rounded-full"
                animate={{
                  width: isActive ? 10 : 6,
                  height: isActive ? 10 : 6,
                  opacity: isActive ? 1 : 0.4,
                }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                style={{
                  background: isActive
                    ? "var(--text-accent)"
                    : "var(--text-secondary)",
                }}
              />
            </span>
            <span
              className="font-mono text-[10px] uppercase tracking-widest opacity-0 transition-opacity duration-200 group-hover:opacity-100"
              style={{
                color: isActive ? "var(--text-accent)" : "var(--text-secondary)",
                opacity: isActive ? 1 : undefined,
              }}
            >
              {s.index} {s.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
