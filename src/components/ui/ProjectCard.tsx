"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ExternalLink, Code2 } from "lucide-react";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
  onOpen: (project: Project) => void;
  featured?: boolean;
  index?: number;
}

export function ProjectCard({
  project,
  onOpen,
  featured = false,
  index = 0,
}: ProjectCardProps) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={cn(
        "group cursor-pointer overflow-hidden rounded-xl border transition-all duration-300 hover:-translate-y-2",
        featured ? "col-span-full lg:grid lg:grid-cols-2" : ""
      )}
      style={{
        background: "var(--bg-secondary)",
        borderColor: "var(--border-color)",
      }}
      onClick={() => onOpen(project)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen(project);
        }
      }}
      role="button"
      tabIndex={0}
      aria-label={`View project: ${project.title}`}
      data-cursor-ring
    >
      <div
        className={cn(
          "relative overflow-hidden",
          featured ? "aspect-video lg:aspect-auto lg:min-h-[280px]" : "aspect-video"
        )}
      >
        <Image
          src={project.coverImage}
          alt={project.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes={featured ? "(max-width: 1024px) 100vw, 50vw" : "(max-width: 768px) 100vw, 33vw"}
        />
        {featured && (
          <span
            className="absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-medium"
            style={{
              background: "var(--text-accent)",
              color: "var(--bg-primary)",
            }}
          >
            Featured
          </span>
        )}
      </div>

      <div className={cn("p-5", featured && "flex flex-col justify-center")}>
        <div className="mb-2 flex items-start justify-between gap-2">
          <h3
            className="font-mono text-lg font-bold"
            style={{ color: "var(--text-primary)" }}
          >
            {project.title}
          </h3>
          <span className="text-xs" style={{ color: "var(--text-secondary)" }}>
            {project.year}
          </span>
        </div>

        <p
          className="mb-4 line-clamp-2 text-sm"
          style={{ color: "var(--text-secondary)" }}
        >
          {project.shortDescription}
        </p>

        <div className="mb-4 flex flex-wrap gap-2">
          {project.techStack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="rounded px-2 py-0.5 font-mono text-xs"
              style={{
                background: "var(--bg-tertiary)",
                color: "var(--text-accent)",
              }}
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex gap-3" onClick={(e) => e.stopPropagation()}>
          {project.liveUrl && project.liveUrl !== "#" && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm transition-colors hover:text-[var(--text-accent)]"
              style={{ color: "var(--text-secondary)" }}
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
              className="inline-flex items-center gap-1 text-sm transition-colors hover:text-[var(--text-accent)]"
              style={{ color: "var(--text-secondary)" }}
              data-cursor-ring
            >
              <Code2 className="h-4 w-4" />
              GitHub
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
