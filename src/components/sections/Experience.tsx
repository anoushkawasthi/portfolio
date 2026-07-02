"use client";

import { FileDown } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { sortedExperience, type ExperienceItem } from "@/data/experience";
import { cn } from "@/lib/utils";

const TYPE_LABEL: Record<ExperienceItem["type"], string> = {
  education: "Education",
  work: "Work",
  project: "Project",
};

function TimelineCard({ item }: { item: ExperienceItem }) {
  return (
    <article
      className={cn(
        "rounded-xl border p-5 sm:p-6",
        item.current && "ring-1 ring-[var(--text-accent)]"
      )}
      style={{
        background: "var(--bg-primary)",
        borderColor: "var(--border-color)",
      }}
    >
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <span
          className="rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider"
          style={{
            background: "var(--bg-tertiary)",
            color: "var(--text-accent)",
          }}
        >
          {TYPE_LABEL[item.type]}
        </span>
        <span className="font-mono text-xs" style={{ color: "var(--text-secondary)" }}>
          {item.dateRange}
        </span>
        {item.current && (
          <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-green-500">
            <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
            Current
          </span>
        )}
      </div>
      <h3 className="font-mono text-lg font-bold sm:text-xl" style={{ color: "var(--text-primary)" }}>
        {item.role}
      </h3>
      <p className="mt-1 text-sm font-medium" style={{ color: "var(--text-accent)" }}>
        {item.organization}
      </p>
      <p className="mt-3 text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
        {item.description}
      </p>
    </article>
  );
}

function PrintEventRow({ item }: { item: ExperienceItem }) {
  return (
    <div className="resume-print-event">
      <p className="resume-print-date">{item.dateRange}</p>
      <h3 className="resume-print-role">{item.role}</h3>
      <p className="resume-print-org">{item.organization}</p>
      <p className="resume-print-desc">{item.description}</p>
    </div>
  );
}

export function Experience() {
  const handlePrint = () => window.print();
  const years = sortedExperience.map((e) => Math.floor(e.startYear));
  const rangeStart = Math.min(...years);
  const rangeEnd = new Date().getFullYear();

  return (
    <section
      id="experience"
      className="resume-timeline-section py-24"
      style={{ background: "var(--bg-secondary)" }}
    >
      <div className="section-container">
        <div className="resume-timeline-screen relative mb-12">
          <SectionHeader
            index="04"
            kicker="Timeline"
            title="Journey"
            description="School, university, internships, hackathons, and the roles that shaped how I build."
          />
          <button
            type="button"
            onClick={handlePrint}
            className="btn-secondary resume-print-hide absolute right-0 top-0 !text-xs"
          >
            <FileDown className="h-4 w-4" />
            Export PDF
          </button>
        </div>

        <div className="resume-timeline-screen relative mx-auto max-w-3xl">
          <div
            className="absolute bottom-0 left-[7px] top-0 w-px sm:left-[11px]"
            style={{ background: "var(--border-color)" }}
            aria-hidden
          />

          <ol className="relative space-y-8">
            {sortedExperience.map((item, index) => (
              <Reveal key={item.id} delay={index * 0.04}>
                <li className="relative pl-10 sm:pl-14">
                  <span
                    className={cn(
                      "absolute left-0 top-6 z-10 h-[15px] w-[15px] rounded-full border-2 sm:h-[23px] sm:w-[23px]",
                      item.current
                        ? "border-[var(--text-accent)] bg-[var(--text-accent)]"
                        : "border-[var(--text-accent)] bg-[var(--bg-secondary)]"
                    )}
                    aria-hidden
                  />
                  <TimelineCard item={item} />
                </li>
              </Reveal>
            ))}
          </ol>
        </div>

        <div id="resume-timeline-print" className="resume-timeline-print hidden">
          <header className="resume-print-header">
            <h1>Experience Timeline</h1>
            <p>
              {rangeStart} — {rangeEnd}
            </p>
          </header>
          {sortedExperience.map((item) => (
            <PrintEventRow key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
