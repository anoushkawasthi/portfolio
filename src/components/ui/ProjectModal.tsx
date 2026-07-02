"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, Code2, ChevronLeft, ChevronRight, Link } from "lucide-react";
import type { Project } from "@/data/projects";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [imageIndex, setImageIndex] = useState(0);

  if (!project) return null;

  const images = project.images.length > 0 ? project.images : [project.coverImage];

  const nextImage = () => setImageIndex((i) => (i + 1) % images.length);
  const prevImage = () =>
    setImageIndex((i) => (i - 1 + images.length) % images.length);

  return (
    <AnimatePresence>
      {project && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/70 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed inset-4 z-[70] m-auto flex max-h-[90vh] max-w-3xl flex-col overflow-hidden rounded-xl border sm:inset-8"
            style={{
              background: "var(--bg-secondary)",
              borderColor: "var(--border-color)",
            }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
          >
            <div className="flex items-center justify-between border-b px-5 py-4" style={{ borderColor: "var(--border-color)" }}>
              <h2 id="modal-title" className="font-mono text-lg font-bold" style={{ color: "var(--text-primary)" }}>
                {project.title}
              </h2>
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg p-2 transition-colors hover:bg-[var(--bg-tertiary)]"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="scrollbar-thin flex-1 overflow-y-auto p-5">
              <motion.div
                layoutId={`project-media-${project.id}`}
                className="relative mb-6 aspect-video overflow-hidden rounded-lg"
              >
                <Image
                  src={images[imageIndex]}
                  alt={`${project.title} screenshot ${imageIndex + 1}`}
                  fill
                  className="object-cover"
                />
                {images.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={prevImage}
                      className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full p-2"
                      style={{ background: "var(--bg-primary)", color: "var(--text-primary)" }}
                      aria-label="Previous image"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={nextImage}
                      className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-2"
                      style={{ background: "var(--bg-primary)", color: "var(--text-primary)" }}
                      aria-label="Next image"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </motion.div>

              <p className="mb-6 leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                {project.fullDescription}
              </p>

              {project.features && project.features.length > 0 && (
                <div className="mb-6">
                  <h3 className="mb-2 font-display font-semibold" style={{ color: "var(--text-primary)" }}>
                    Key Features
                  </h3>
                  <ul className="list-inside list-disc space-y-1 text-sm" style={{ color: "var(--text-secondary)" }}>
                    {project.features.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                </div>
              )}

              {project.challenges && (
                <div className="mb-6">
                  <h3 className="mb-2 font-display font-semibold" style={{ color: "var(--text-primary)" }}>
                    Challenges & Learnings
                  </h3>
                  <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                    {project.challenges}
                  </p>
                </div>
              )}

              <div className="mb-6 flex flex-wrap gap-2">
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

              <div className="flex gap-3">
                {project.liveUrl && project.liveUrl !== "#" && (
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
                    <ExternalLink className="h-4 w-4" />
                    Live Demo
                  </a>
                )}
                {project.githubUrl && (
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                    <Code2 className="h-4 w-4" />
                    GitHub
                  </a>
                )}
                {project.linkedinUrl && (
                  <a href={project.linkedinUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                    <Link className="h-4 w-4" />
                    LinkedIn
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
