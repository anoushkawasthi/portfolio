"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { useBackToTopVisible, useReducedMotion } from "@/hooks/useTypingEffect";
import { cn } from "@/lib/utils";

export function BackToTop() {
  const visible = useBackToTopVisible(400);
  const reducedMotion = useReducedMotion();
  const [show, setShow] = useState(false);

  useEffect(() => {
    setShow(visible);
  }, [visible]);

  if (!show) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" })}
      className={cn(
        "fixed bottom-24 right-6 z-40 flex h-10 w-10 items-center justify-center rounded-full border shadow-lg transition-all duration-300 sm:bottom-8",
        visible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
      )}
      style={{
        background: "var(--bg-secondary)",
        borderColor: "var(--border-color)",
        color: "var(--text-accent)",
      }}
      aria-label="Back to top"
    >
      <ArrowUp className="h-5 w-5" />
    </button>
  );
}
