"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  MotionValue,
} from "framer-motion";
import { ExternalLink, Code2, ChevronDown, Maximize2, Link } from "lucide-react";
import { projects, type Project } from "@/data/projects";
import { ProjectModal } from "@/components/ui/ProjectModal";
import { useReducedMotion } from "@/hooks/useTypingEffect";
import { cn } from "@/lib/utils";

interface ProjectsProps {
  selectedProject?: Project | null;
  onSelectProject?: (project: Project | null) => void;
}

function ProjectPreview({ project, imageY }: { project: Project; imageY: MotionValue<number> }) {
  const hasEmbed =
    project.embedUrl || (project.liveUrl && project.liveUrl !== "#");

  return (
    <motion.div
      layoutId={`project-media-${project.id}`}
      className="relative h-full w-full overflow-hidden rounded-xl border"
      style={{ borderColor: "var(--border-color)" }}
    >
      {hasEmbed ? (
        <iframe
          src={project.embedUrl ?? project.liveUrl}
          title={`${project.title} preview`}
          className="h-full w-full bg-[var(--bg-tertiary)]"
          loading="lazy"
          sandbox="allow-scripts allow-same-origin allow-popups"
        />
      ) : (
        <motion.div className="relative h-full w-full" style={{ y: imageY }}>
          <Image
            src={project.coverImage}
            alt={project.title}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
            priority={project.featured}
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(135deg, transparent 40%, color-mix(in srgb, var(--text-accent) 8%, transparent))",
            }}
          />
        </motion.div>
      )}
    </motion.div>
  );
}

function ProjectMetadata({
  project,
  index,
  total,
  opacity,
  x,
  onOpen,
}: {
  project: Project;
  index: number;
  total: number;
  opacity: MotionValue<number>;
  x: MotionValue<number>;
  onOpen?: () => void;
}) {
  return (
    <motion.div
      className="flex h-full flex-col justify-center px-6 py-8 lg:px-12 lg:py-0"
      style={{ opacity, x }}
    >
      <p className="section-title mb-2">
        {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
      </p>
      <h3
        className="mb-3 font-mono text-2xl font-bold sm:text-3xl lg:text-4xl"
        style={{ color: "var(--text-primary)" }}
      >
        {project.title}
      </h3>
      <p className="mb-2 text-sm" style={{ color: "var(--text-accent)" }}>
        {project.year} · {project.tags.join(" · ")}
      </p>
      <p
        className="mb-6 max-w-lg text-base leading-relaxed"
        style={{ color: "var(--text-secondary)" }}
      >
        {project.fullDescription}
      </p>

      {project.features && project.features.length > 0 && (
        <ul className="mb-6 space-y-2">
          {project.features.map((feature) => (
            <li
              key={feature}
              className="flex items-start gap-2 text-sm"
              style={{ color: "var(--text-secondary)" }}
            >
              <span style={{ color: "var(--text-accent)" }}>→</span>
              {feature}
            </li>
          ))}
        </ul>
      )}

      <div className="mb-6 flex flex-wrap gap-2">
        {project.techStack.map((tech) => (
          <span
            key={tech}
            className="rounded px-2 py-1 font-mono text-xs"
            style={{
              background: "var(--bg-tertiary)",
              color: "var(--text-accent)",
            }}
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="flex flex-wrap gap-3">
        {onOpen && (
          <button
            type="button"
            onClick={onOpen}
            className="btn-primary !py-2 !text-xs"
            data-cursor-ring
          >
            <Maximize2 className="h-4 w-4" />
            View details
          </button>
        )}
        {project.liveUrl && project.liveUrl !== "#" && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary !py-2 !text-xs"
            data-cursor-ring
          >
            <ExternalLink className="h-4 w-4" />
            Live Demo
          </a>
        )}
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary !py-2 !text-xs"
            data-cursor-ring
          >
            <Code2 className="h-4 w-4" />
            GitHub
          </a>
        )}
        {project.linkedinUrl && (
          <a
            href={project.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary !py-2 !text-xs"
            data-cursor-ring
          >
            <Link className="h-4 w-4" />
            LinkedIn
          </a>
        )}
      </div>
    </motion.div>
  );
}

function DeepDivePanel({
  project,
  index,
  total,
  scrollYProgress,
  onOpen,
}: {
  project: Project;
  index: number;
  total: number;
  scrollYProgress: MotionValue<number>;
  onOpen?: () => void;
}) {
  const segment = 1 / Math.max(total - 1, 1);
  const start = Math.max(0, (index - 0.4) * segment);
  const peak = index * segment;
  const end = Math.min(1, (index + 0.4) * segment);

  const panelOpacity = useTransform(
    scrollYProgress,
    index === 0
      ? [0, peak, end]
      : index === total - 1
        ? [start, peak, 1]
        : [start, peak, end],
    index === 0
      ? [1, 1, 0.35]
      : index === total - 1
        ? [0.35, 1, 1]
        : [0.35, 1, 0.35]
  );

  const metaX = useTransform(scrollYProgress, [start, peak, end], [40, 0, -40]);
  const imageY = useTransform(scrollYProgress, [start, peak, end], [24, 0, -24]);

  return (
    <div className="flex h-full w-screen shrink-0 flex-col lg:flex-row">
      <div className="h-[42vh] shrink-0 p-4 pt-2 lg:h-full lg:w-1/2 lg:p-8">
        <ProjectPreview project={project} imageY={imageY} />
      </div>
      <div className="min-h-0 flex-1 lg:w-1/2">
        <ProjectMetadata
          project={project}
          index={index}
          total={total}
          opacity={panelOpacity}
          x={metaX}
          onOpen={onOpen}
        />
      </div>
    </div>
  );
}

function ScrollProgressDots({
  scrollYProgress,
  count,
}: {
  scrollYProgress: MotionValue<number>;
  count: number;
}) {
  return (
    <div className="absolute right-4 top-1/2 z-10 hidden -translate-y-1/2 flex-col gap-2 lg:flex">
      {Array.from({ length: count }).map((_, i) => (
        <ProgressDot key={i} index={i} count={count} scrollYProgress={scrollYProgress} />
      ))}
    </div>
  );
}

function ProgressDot({
  index,
  count,
  scrollYProgress,
}: {
  index: number;
  count: number;
  scrollYProgress: MotionValue<number>;
}) {
  const segment = 1 / Math.max(count - 1, 1);
  const peak = index * segment;
  const scale = useTransform(
    scrollYProgress,
    [Math.max(0, peak - segment * 0.5), peak, Math.min(1, peak + segment * 0.5)],
    [1, 1.6, 1]
  );
  const opacity = useTransform(
    scrollYProgress,
    [Math.max(0, peak - segment * 0.5), peak, Math.min(1, peak + segment * 0.5)],
    [0.35, 1, 0.35]
  );

  return (
    <motion.div
      className="h-2 w-2 rounded-full"
      style={{
        scale,
        opacity,
        background: "var(--text-accent)",
      }}
    />
  );
}

function MobileProjectList({ onOpen }: { onOpen?: (project: Project) => void }) {
  return (
    <div className="space-y-8">
      {projects.map((project, index) => (
        <article
          key={project.id}
          className="overflow-hidden rounded-xl border"
          style={{
            borderColor: "var(--border-color)",
            background: "var(--bg-secondary)",
          }}
        >
          <div className="relative aspect-video">
            <Image
              src={project.coverImage}
              alt={project.title}
              fill
              className="object-cover"
              sizes="100vw"
            />
          </div>
          <div className="p-6">
            <p className="section-title mb-1">
              {String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
            </p>
            <h3 className="mb-2 font-mono text-xl font-bold">{project.title}</h3>
            <p className="mb-4 text-sm" style={{ color: "var(--text-secondary)" }}>
              {project.fullDescription}
            </p>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded px-2 py-1 font-mono text-xs"
                  style={{ background: "var(--bg-tertiary)", color: "var(--text-accent)" }}
                >
                  {tech}
                </span>
              ))}
            </div>
            {onOpen && (
              <button
                type="button"
                onClick={() => onOpen(project)}
                className="btn-primary mt-5 !py-2 !text-xs"
                data-cursor-ring
              >
                <Maximize2 className="h-4 w-4" />
                View details
              </button>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}

export function Projects({
  selectedProject: externalSelected,
  onSelectProject,
}: ProjectsProps = {}) {
  const containerRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const x = useTransform(
    scrollYProgress,
    [0, 1],
    ["0vw", `-${(projects.length - 1) * 100}vw`]
  );
  const smoothX = useSpring(x, { stiffness: 120, damping: 28, mass: 0.4 });

  const hintOpacity = useTransform(scrollYProgress, [0, 0.08], [1, 0]);

  return (
    <>
      <section
        id="projects"
        ref={containerRef}
        className="relative"
        style={{ height: reducedMotion ? "auto" : `${projects.length * 100}vh` }}
        aria-label="Projects deep dive"
      >
        <div className={cn(reducedMotion ? "py-24" : "sticky top-0 h-screen overflow-hidden")}>
          <div className="section-container relative flex h-full flex-col">
            <div className="shrink-0 pt-20 pb-4">
              <p className="section-title">Work</p>
              <h2 className="section-heading !mb-0">Project deep dive</h2>
            </div>

            {reducedMotion ? (
              <MobileProjectList onOpen={(p) => onSelectProject?.(p)} />
            ) : (
              <>
                <motion.div
                  className="pointer-events-none absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2 font-mono text-xs"
                  style={{ opacity: hintOpacity, color: "var(--text-secondary)" }}
                >
                  <ChevronDown className="h-4 w-4 animate-bounce" />
                  Scroll to explore projects
                </motion.div>

                <ScrollProgressDots scrollYProgress={scrollYProgress} count={projects.length} />

                <div className="relative min-h-0 flex-1 overflow-hidden">
                  <motion.div
                    className="flex h-full"
                    style={{
                      x: smoothX,
                      width: `${projects.length * 100}vw`,
                    }}
                  >
                    {projects.map((project, index) => (
                      <DeepDivePanel
                        key={project.id}
                        project={project}
                        index={index}
                        total={projects.length}
                        scrollYProgress={scrollYProgress}
                        onOpen={() => onSelectProject?.(project)}
                      />
                    ))}
                  </motion.div>
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      <ProjectModal
        project={externalSelected ?? null}
        onClose={() => onSelectProject?.(null)}
      />
    </>
  );
}
