"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search } from "lucide-react";
import {
  buildCommands,
  groupCommands,
  GROUP_ORDER,
  type Command,
  type CommandGroup,
  type CommandPaletteHandlers,
} from "@/lib/commands";
import { fuzzyScore } from "@/lib/fuzzy";
import { cn } from "@/lib/utils";

interface CommandPaletteProps extends CommandPaletteHandlers {
  isOpen: boolean;
  onClose: () => void;
}

export function CommandPalette({
  isOpen,
  onClose,
  onOpenProject,
  onSetTheme,
  onOpenTerminal,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [feedback, setFeedback] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const allCommands = useMemo(
    () =>
      buildCommands({
        onOpenProject,
        onSetTheme,
        onOpenTerminal,
      }),
    [onOpenProject, onSetTheme, onOpenTerminal]
  );

  const filtered = useMemo(() => {
    if (!query.trim()) return allCommands;

    return allCommands
      .map((cmd) => ({
        cmd,
        score: fuzzyScore(query, [
          cmd.label,
          cmd.description ?? "",
          ...cmd.keywords,
        ]),
      }))
      .filter(({ score }) => score > 0)
      .sort((a, b) => b.score - a.score)
      .map(({ cmd }) => cmd);
  }, [allCommands, query]);

  const grouped = useMemo(() => groupCommands(filtered), [filtered]);

  const flatList = useMemo(() => {
    const items: Command[] = [];
    for (const g of GROUP_ORDER) {
      const cmds = grouped.get(g) ?? [];
      items.push(...cmds);
    }
    return items;
  }, [grouped]);

  const execute = useCallback(
    async (cmd: Command) => {
      const isCopy = cmd.id.startsWith("action-copy");
      await cmd.perform();
      if (isCopy) {
        setFeedback("Copied to clipboard");
        setTimeout(() => {
          setFeedback(null);
          onClose();
        }, 500);
      } else {
        onClose();
      }
    },
    [onClose]
  );

  useEffect(() => {
    if (isOpen) {
      setQuery("");
      setSelectedIndex(0);
      setFeedback(null);
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [isOpen]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }

      if (flatList.length === 0) return;

      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((i) => (i + 1) % flatList.length);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((i) => (i - 1 + flatList.length) % flatList.length);
      } else if (e.key === "Enter") {
        e.preventDefault();
        const cmd = flatList[selectedIndex];
        if (cmd) void execute(cmd);
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, flatList, selectedIndex, execute, onClose]);

  useEffect(() => {
    const el = listRef.current?.querySelector(`[data-index="${selectedIndex}"]`);
    el?.scrollIntoView({ block: "nearest" });
  }, [selectedIndex]);

  const indexedByGroup = useMemo(() => {
    const result = new Map<CommandGroup, { cmd: Command; index: number }[]>();
    let i = 0;
    for (const g of GROUP_ORDER) {
      const entries = (grouped.get(g) ?? []).map((cmd) => ({
        cmd,
        index: i++,
      }));
      result.set(g, entries);
    }
    return result;
  }, [grouped]);

  const isMac =
    typeof navigator !== "undefined" &&
    /Mac|iPhone|iPad/.test(navigator.platform);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] bg-black/60 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            transition={{ duration: 0.15 }}
            className="fixed left-1/2 top-[18%] z-[91] w-[calc(100%-2rem)] max-w-xl -translate-x-1/2 overflow-hidden rounded-xl border shadow-2xl"
            style={{
              background: "var(--bg-secondary)",
              borderColor: "var(--border-color)",
            }}
          >
            <div
              className="flex items-center gap-3 border-b px-4"
              style={{ borderColor: "var(--border-color)" }}
            >
              <Search
                className="h-4 w-4 shrink-0"
                style={{ color: "var(--text-secondary)" }}
              />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search commands, projects, themes..."
                className="flex-1 bg-transparent py-4 font-mono text-sm outline-none"
                style={{ color: "var(--text-primary)" }}
                aria-autocomplete="list"
                aria-controls="command-palette-list"
                aria-activedescendant={
                  flatList[selectedIndex]
                    ? `command-${flatList[selectedIndex].id}`
                    : undefined
                }
                autoComplete="off"
                spellCheck={false}
              />
              {feedback && (
                <span className="text-xs text-green-400">{feedback}</span>
              )}
            </div>

            <div
              id="command-palette-list"
              ref={listRef}
              className="scrollbar-thin max-h-[min(360px,50vh)] overflow-y-auto p-2"
              role="listbox"
            >
              {flatList.length === 0 ? (
                <p
                  className="px-3 py-8 text-center font-mono text-sm"
                  style={{ color: "var(--text-secondary)" }}
                >
                  No results for &ldquo;{query}&rdquo;
                </p>
              ) : (
                GROUP_ORDER.map((group) => {
                  const entries = indexedByGroup.get(group) ?? [];
                  if (entries.length === 0) return null;

                  return (
                    <div key={group} className="mb-2">
                      <p
                        className="px-3 py-1.5 text-[10px] font-semibold uppercase tracking-widest"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        {group}
                      </p>
                      {entries.map(({ cmd, index: idx }) => {
                        const Icon = cmd.icon;
                        const isSelected = idx === selectedIndex;

                        return (
                          <button
                            key={cmd.id}
                            id={`command-${cmd.id}`}
                            type="button"
                            data-index={idx}
                            role="option"
                            aria-selected={isSelected}
                            onClick={() => void execute(cmd)}
                            onMouseEnter={() => setSelectedIndex(idx)}
                            className={cn(
                              "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors",
                              isSelected && "bg-[var(--bg-tertiary)]"
                            )}
                          >
                            <Icon
                              className="h-4 w-4 shrink-0"
                              style={{
                                color: isSelected
                                  ? "var(--text-accent)"
                                  : "var(--text-secondary)",
                              }}
                            />
                            <div className="min-w-0 flex-1">
                              <p
                                className="truncate text-sm font-medium"
                                style={{ color: "var(--text-primary)" }}
                              >
                                {cmd.label}
                              </p>
                              {cmd.description && (
                                <p
                                  className="truncate text-xs"
                                  style={{ color: "var(--text-secondary)" }}
                                >
                                  {cmd.description}
                                </p>
                              )}
                            </div>
                            {cmd.shortcut && (
                              <kbd
                                className="hidden rounded border px-1.5 py-0.5 font-mono text-[10px] sm:inline"
                                style={{
                                  borderColor: "var(--border-color)",
                                  color: "var(--text-secondary)",
                                }}
                              >
                                {cmd.shortcut}
                              </kbd>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  );
                })
              )}
            </div>

            <div
              className="flex items-center justify-between border-t px-4 py-2.5 font-mono text-[10px]"
              style={{
                borderColor: "var(--border-color)",
                color: "var(--text-secondary)",
              }}
            >
              <div className="flex gap-3">
                <span>
                  <kbd className="rounded border px-1" style={{ borderColor: "var(--border-color)" }}>↑↓</kbd> navigate
                </span>
                <span>
                  <kbd className="rounded border px-1" style={{ borderColor: "var(--border-color)" }}>↵</kbd> select
                </span>
                <span>
                  <kbd className="rounded border px-1" style={{ borderColor: "var(--border-color)" }}>esc</kbd> close
                </span>
              </div>
              <span className="hidden sm:inline">
                {isMac ? "⌘" : "Ctrl+"}K
              </span>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
