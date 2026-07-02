"use client";

import { motion } from "framer-motion";
import { Code2, Palette, Lightbulb, Sparkles } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal, Stagger, staggerItem } from "@/components/ui/Reveal";
import { siteConfig } from "@/data/config";

const facets = [
  {
    name: "Full-stack",
    icon: Code2,
    blurb: "Next.js frontends, Nest/FastAPI backends, and the glue between them.",
  },
  {
    name: "UI",
    icon: Palette,
    blurb: "Interfaces that are readable, responsive, and not over-animated.",
  },
  {
    name: "ML & tools",
    icon: Lightbulb,
    blurb: "RAG pipelines, PDF generators, and small tools that solve one problem well.",
  },
];

export function About() {
  return (
    <section id="about" className="py-24">
      <div className="section-container">
        <SectionHeader index="02" kicker="About" title="About me" />

        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <p
              className="text-lg leading-relaxed sm:text-xl"
              style={{ color: "var(--text-secondary)" }}
            >
              {siteConfig.bio}
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {facets.map((facet, i) => {
                const Icon = facet.icon;
                return (
                  <motion.div
                    key={facet.name}
                    className="card-surface rounded-2xl p-4"
                    whileHover={{ y: -6, rotate: -1 }}
                    transition={{ type: "spring", stiffness: 300, damping: 18 }}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    style={{ transitionDelay: `${i * 60}ms` }}
                  >
                    <span
                      className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-full"
                      style={{
                        background: "color-mix(in srgb, var(--text-accent) 16%, transparent)",
                      }}
                    >
                      <Icon
                        className="h-4 w-4"
                        style={{ color: "var(--text-accent)" }}
                      />
                    </span>
                    <p
                      className="font-display text-sm font-semibold"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {facet.name}
                    </p>
                    <p
                      className="mt-1 text-xs leading-relaxed"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {facet.blurb}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div
              className="rounded-3xl border p-6 sm:p-7"
              style={{
                borderColor: "var(--border-color)",
                background:
                  "linear-gradient(160deg, color-mix(in srgb, var(--text-accent) 10%, var(--bg-secondary)), var(--bg-secondary))",
              }}
            >
              <p
                className="mb-1 font-display text-lg font-semibold"
                style={{ color: "var(--text-primary)" }}
              >
                Currently into
              </p>
              <p className="mb-5 text-sm" style={{ color: "var(--text-secondary)" }}>
                A few things keeping me curious right now
              </p>
              <Stagger className="space-y-3">
                {siteConfig.nowExploring.map((item) => (
                  <motion.div
                    key={item}
                    variants={staggerItem}
                    className="flex items-center gap-3 rounded-2xl px-4 py-3"
                    style={{
                      background: "color-mix(in srgb, var(--bg-primary) 55%, transparent)",
                      color: "var(--text-primary)",
                    }}
                  >
                    <span
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full"
                      style={{
                        background: "color-mix(in srgb, var(--text-accent) 20%, transparent)",
                      }}
                    >
                      <Sparkles
                        className="h-3.5 w-3.5"
                        style={{ color: "var(--text-accent)" }}
                      />
                    </span>
                    <span className="text-sm">{item}</span>
                  </motion.div>
                ))}
              </Stagger>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <div
            className="mt-12 overflow-hidden rounded-full border py-3"
            style={{
              borderColor: "var(--border-color)",
              background: "color-mix(in srgb, var(--bg-secondary) 70%, transparent)",
            }}
          >
            <div className="ticker-track flex whitespace-nowrap">
              {[...siteConfig.funFacts, ...siteConfig.funFacts].map((fact, i) => (
                <span
                  key={`${fact}-${i}`}
                  className="flex items-center text-sm"
                  style={{ color: "var(--text-secondary)" }}
                >
                  <span className="mx-4">{fact}</span>
                  <span style={{ color: "var(--text-accent)" }}>✦</span>
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
