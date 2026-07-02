"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import {
  useTerminal,
  TERMINAL_QUICK_COMMANDS,
  type TerminalOutput,
} from "@/hooks/useTerminal";
import { siteConfig } from "@/data/config";
import { TERMINAL_SHORTCUTS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { TerminalShortcutHint } from "@/components/ui/TerminalShortcutHint";

interface TerminalProps {
  isOpen: boolean;
  onClose: () => void;
  onMinimize: () => void;
  onOpenProject?: (id: string) => void;
}

function TerminalActions({
  actions,
  onRun,
}: {
  actions: TerminalOutput["actions"];
  onRun: (command: string) => void;
}) {
  if (!actions?.length) return null;

  return (
    <div className="mt-2 flex flex-wrap gap-1.5">
      {actions.map((action) => (
        <button
          key={`${action.label}-${action.command}`}
          type="button"
          onClick={() => onRun(action.command)}
          className="rounded-md border px-2 py-0.5 font-mono text-[11px] transition-colors hover:border-[var(--text-accent)] hover:text-[var(--text-accent)]"
          style={{
            borderColor: "var(--border-color)",
            color: "var(--text-secondary)",
            background: "color-mix(in srgb, var(--bg-tertiary) 80%, transparent)",
          }}
        >
          {action.label}
        </button>
      ))}
    </div>
  );
}

export function Terminal({
  isOpen,
  onClose,
  onMinimize,
  onOpenProject,
}: TerminalProps) {
  const [input, setInput] = useState("");
  const [minimized, setMinimized] = useState(false);
  const [completionHint, setCompletionHint] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const outputRef = useRef<HTMLDivElement>(null);

  const {
    outputs,
    executeCommand,
    navigateHistory,
    getCompletions,
    getCompletionSuffix,
    showCompletions,
    runIntro,
    introDone,
  } = useTerminal({ onOpenProject, onClose });

  const runCommand = useCallback(
    (command: string) => {
      executeCommand(command);
      setInput("");
      setCompletionHint("");
    },
    [executeCommand]
  );

  useEffect(() => {
    if (isOpen && !introDone) {
      runIntro();
    }
  }, [isOpen, introDone, runIntro]);

  useEffect(() => {
    if (isOpen && !minimized) {
      inputRef.current?.focus();
    }
  }, [isOpen, minimized, outputs]);

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [outputs]);

  useEffect(() => {
    setCompletionHint(getCompletionSuffix(input));
  }, [input, getCompletionSuffix]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runCommand(input);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      const prev = navigateHistory("up");
      if (prev !== null) setInput(prev);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = navigateHistory("down");
      if (next !== null) setInput(next);
    } else if (e.key === "Tab") {
      e.preventDefault();
      const completions = getCompletions(input);
      if (completions.length === 1) {
        setInput(completions[0]);
      } else if (completions.length > 1) {
        showCompletions(input);
      }
    }
  };

  const handleMinimize = () => {
    setMinimized(true);
    onMinimize();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: "100%", opacity: 0 }}
        animate={{ y: minimized ? "calc(100% - 40px)" : 0, opacity: 1 }}
        exit={{ y: "100%", opacity: 0 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        className={cn(
          "terminal-window fixed bottom-0 left-0 right-0 z-[80] mx-auto flex max-h-[70vh] w-full max-w-4xl flex-col overflow-hidden rounded-t-xl sm:left-4 sm:right-4",
          minimized && "max-h-10"
        )}
        role="dialog"
        aria-label="Portfolio terminal"
      >
        <div
          className="flex cursor-grab items-center gap-2 border-b px-4 py-2 active:cursor-grabbing"
          style={{ borderColor: "var(--border-color)", background: "var(--bg-tertiary)" }}
        >
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={onClose}
              className="h-3 w-3 rounded-full bg-red-500 transition-opacity hover:opacity-80"
              aria-label="Close terminal"
            />
            <button
              type="button"
              onClick={handleMinimize}
              className="h-3 w-3 rounded-full bg-yellow-500 transition-opacity hover:opacity-80"
              aria-label="Minimize terminal"
            />
            <span className="h-3 w-3 rounded-full bg-green-500" />
          </div>
          <span className="mx-auto font-mono text-xs" style={{ color: "var(--text-secondary)" }}>
            {siteConfig.name.toLowerCase()}@portfolio ~ terminal
          </span>
          <button type="button" onClick={onClose} className="p-1 md:hidden" aria-label="Close">
            <X className="h-4 w-4" />
          </button>
        </div>

        {!minimized && (
          <>
            <div
              ref={outputRef}
              className="scrollbar-thin flex-1 overflow-y-auto p-4 font-mono text-sm"
              style={{ color: "var(--text-primary)", minHeight: "200px" }}
            >
              {outputs.map((line, i) => (
                <div key={i} className="mb-2 whitespace-pre-wrap">
                  {line.type === "input" && (
                    <span style={{ color: "var(--text-accent)" }}>{"> "}</span>
                  )}
                  {line.type === "error" ? (
                    <span className="text-red-400">{line.content}</span>
                  ) : line.type === "ascii" ? (
                    <pre className="text-glow" style={{ color: "var(--text-accent)" }}>
                      {line.content}
                    </pre>
                  ) : (
                    line.content
                  )}
                  <TerminalActions actions={line.actions} onRun={runCommand} />
                </div>
              ))}
            </div>

            <div
              className="flex flex-wrap gap-1.5 border-t px-4 py-2"
              style={{ borderColor: "var(--border-color)" }}
            >
              {TERMINAL_QUICK_COMMANDS.map((command) => (
                <button
                  key={command}
                  type="button"
                  onClick={() => runCommand(command)}
                  className="rounded-full border px-2.5 py-0.5 font-mono text-[10px] transition-colors hover:border-[var(--text-accent)] hover:text-[var(--text-accent)]"
                  style={{
                    borderColor: "var(--border-color)",
                    color: "var(--text-secondary)",
                  }}
                >
                  {command}
                </button>
              ))}
            </div>

            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t px-4 py-3"
              style={{ borderColor: "var(--border-color)" }}
            >
              <span style={{ color: "var(--text-accent)" }}>{">"}</span>
              <div className="relative min-w-0 flex-1">
                {completionHint && (
                  <span
                    className="pointer-events-none absolute inset-0 truncate font-mono text-sm"
                    style={{ color: "var(--text-secondary)", opacity: 0.45 }}
                    aria-hidden
                  >
                    <span className="invisible">{input}</span>
                    {completionHint}
                  </span>
                )}
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="relative w-full bg-transparent font-mono text-sm outline-none"
                  style={{ color: "var(--text-primary)" }}
                  aria-label="Terminal input"
                  autoComplete="off"
                  spellCheck={false}
                  placeholder="try: neofetch, goto contact, random"
                />
              </div>
              <span className="blink-cursor w-0 overflow-visible" aria-hidden />
            </form>
          </>
        )}
      </motion.div>
    </AnimatePresence>
  );
}

interface TerminalLauncherProps {
  onOpenProject?: (id: string) => void;
}

export function TerminalLauncher({ onOpenProject }: TerminalLauncherProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const openTerminal = useCallback(() => setIsOpen(true), []);
  const closeTerminal = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    const seen = localStorage.getItem(TERMINAL_SHORTCUTS.storageKeys.terminalHintSeen);
    if (!seen) {
      setShowHint(true);
      const t = setTimeout(() => {
        setShowHint(false);
        localStorage.setItem(TERMINAL_SHORTCUTS.storageKeys.terminalHintSeen, "true");
      }, 5000);
      return () => clearTimeout(t);
    }
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key.toLowerCase() === "m") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    const onOpen = () => setIsOpen(true);
    window.addEventListener("portfolio:open-terminal", onOpen);
    return () => window.removeEventListener("portfolio:open-terminal", onOpen);
  }, []);

  return (
    <>
      <TerminalShortcutHint variant="floating" />

      <AnimatePresence>
        {showHint && !isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="fixed bottom-20 left-1/2 z-40 -translate-x-1/2 rounded-lg border px-4 py-2 font-mono text-xs sm:bottom-8"
            style={{
              background: "var(--bg-secondary)",
              borderColor: "var(--border-color)",
              color: "var(--text-secondary)",
            }}
          >
            Press {TERMINAL_SHORTCUTS.open[0].label} to open terminal
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={openTerminal}
        className="fixed bottom-6 right-6 z-40 flex h-12 w-12 items-center justify-center rounded-full border font-mono text-sm shadow-lg transition-all hover:scale-105 hover:shadow-[0_0_20px_var(--text-accent)] md:hidden"
        style={{
          background: "var(--bg-secondary)",
          borderColor: "var(--text-accent)",
          color: "var(--text-accent)",
        }}
        aria-label="Open terminal"
      >
        {">_"}
      </button>

      <Terminal
        isOpen={isOpen}
        onClose={closeTerminal}
        onMinimize={() => {}}
        onOpenProject={(id) => {
          onOpenProject?.(id);
        }}
      />
    </>
  );
}
