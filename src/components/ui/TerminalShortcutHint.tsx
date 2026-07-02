"use client";

import { Terminal } from "lucide-react";
import { TERMINAL_SHORTCUTS } from "@/lib/constants";

function openTerminal() {
  window.dispatchEvent(new CustomEvent("portfolio:open-terminal"));
}

function ShortcutKeys() {
  const label = TERMINAL_SHORTCUTS.open[0].label;

  return (
    <span className="inline-flex items-center gap-1">
      {label.split(" + ").map((part, i) => (
        <span key={part} className="inline-flex items-center gap-1">
          {i > 0 && (
            <span className="text-[10px] opacity-60" aria-hidden>
              +
            </span>
          )}
          <kbd
            className="rounded-md border px-1.5 py-0.5 font-mono text-[10px] font-medium leading-none"
            style={{
              borderColor: "var(--border-color)",
              background: "color-mix(in srgb, var(--bg-primary) 70%, transparent)",
              color: "var(--text-primary)",
            }}
          >
            {part}
          </kbd>
        </span>
      ))}
    </span>
  );
}

export function TerminalShortcutHint({
  variant = "footer",
}: {
  variant?: "footer" | "floating";
}) {
  if (variant === "floating") {
    return (
      <button
        type="button"
        onClick={openTerminal}
        className="group fixed bottom-6 left-6 z-40 hidden items-center gap-2 rounded-full border px-3 py-2 text-xs shadow-lg transition-all hover:scale-[1.03] hover:shadow-[0_8px_24px_color-mix(in_srgb,var(--text-accent)_25%,transparent)] md:flex"
        style={{
          background: "color-mix(in srgb, var(--bg-secondary) 92%, transparent)",
          borderColor: "var(--border-color)",
          color: "var(--text-secondary)",
        }}
        aria-label={`Open terminal with ${TERMINAL_SHORTCUTS.open[0].label}`}
      >
        <Terminal
          className="h-3.5 w-3.5 transition-colors group-hover:text-[var(--text-accent)]"
          style={{ color: "var(--text-accent)" }}
        />
        <span className="font-display font-medium">Try the terminal</span>
        <ShortcutKeys />
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={openTerminal}
      className="group inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs transition-colors hover:border-[var(--text-accent)]"
      style={{
        borderColor: "var(--border-color)",
        background: "color-mix(in srgb, var(--bg-secondary) 80%, transparent)",
        color: "var(--text-secondary)",
      }}
      aria-label={`Open terminal with ${TERMINAL_SHORTCUTS.open[0].label}`}
    >
      <Terminal
        className="h-3.5 w-3.5"
        style={{ color: "var(--text-accent)" }}
      />
      <span>
        Hidden terminal: <ShortcutKeys />
      </span>
    </button>
  );
}
