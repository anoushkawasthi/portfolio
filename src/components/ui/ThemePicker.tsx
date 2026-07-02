"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Palette, Check } from "lucide-react";
import { themes } from "@/data/themes";
import { useThemeContext } from "@/components/providers/ThemeProvider";
import { cn } from "@/lib/utils";

export function ThemePicker() {
  const [open, setOpen] = useState(false);
  const { themeName, setTheme } = useThemeContext();

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="rounded-lg p-2 transition-colors hover:bg-[var(--bg-secondary)]"
        aria-label="Open theme picker"
        aria-expanded={open}
      >
        <Palette className="h-5 w-5" style={{ color: "var(--text-accent)" }} />
      </button>

      <AnimatePresence>
        {open && (
          <>
            <div
              className="fixed inset-0 z-40"
              onClick={() => setOpen(false)}
              aria-hidden
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -4 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -4 }}
              transition={{ duration: 0.15 }}
              className="absolute right-0 top-full z-50 mt-2 w-52 rounded-xl border p-3 shadow-xl"
              style={{
                background: "var(--bg-secondary)",
                borderColor: "var(--border-color)",
              }}
            >
              <p
                className="mb-2 text-xs font-medium uppercase tracking-wider"
                style={{ color: "var(--text-secondary)" }}
              >
                Theme
              </p>
              <div className="space-y-1">
                {themes.map((theme) => (
                  <button
                    key={theme.name}
                    type="button"
                    onClick={() => {
                      setTheme(theme.name);
                      setOpen(false);
                    }}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-lg px-2 py-2 text-left text-sm transition-colors hover:bg-[var(--bg-tertiary)]",
                      themeName === theme.name && "bg-[var(--bg-tertiary)]"
                    )}
                  >
                    <span
                      className={cn(
                        "h-4 w-4 shrink-0 rounded-full ring-2 ring-offset-2",
                        themeName === theme.name
                          ? "ring-[var(--text-accent)]"
                          : "ring-transparent"
                      )}
                      style={{
                        backgroundColor: theme.swatch,
                      }}
                    />
                    <span style={{ color: "var(--text-primary)" }}>
                      {theme.label}
                    </span>
                    {themeName === theme.name && (
                      <Check
                        className="ml-auto h-4 w-4"
                        style={{ color: "var(--text-accent)" }}
                      />
                    )}
                  </button>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
