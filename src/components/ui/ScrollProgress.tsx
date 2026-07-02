"use client";

import { useScrollProgress } from "@/hooks/useTypingEffect";
import { useReducedMotion } from "@/hooks/useTypingEffect";

export function ScrollProgress() {
  const progress = useScrollProgress();
  const reducedMotion = useReducedMotion();

  if (reducedMotion) return null;

  return (
    <div
      className="fixed left-0 top-0 z-[100] h-[2px] w-full"
      role="progressbar"
      aria-valuenow={Math.round(progress * 100)}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label="Scroll progress"
    >
      <div
        className="h-full transition-[width] duration-150 ease-out"
        style={{
          width: `${progress * 100}%`,
          backgroundColor: "var(--text-accent)",
        }}
      />
    </div>
  );
}
