"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { CommandPalette } from "@/components/ui/CommandPalette";
import { useThemeContext } from "@/components/providers/ThemeProvider";
import type { Project } from "@/data/projects";

interface CommandPaletteContextValue {
  open: () => void;
  close: () => void;
  toggle: () => void;
  isOpen: boolean;
}

const CommandPaletteContext = createContext<CommandPaletteContextValue | null>(
  null
);

interface CommandPaletteProviderProps {
  children: ReactNode;
  onOpenProject: (id: string) => void;
}

export function CommandPaletteProvider({
  children,
  onOpenProject,
}: CommandPaletteProviderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { setTheme } = useThemeContext();

  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);
  const toggle = useCallback(() => setIsOpen((v) => !v), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        toggle();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [toggle]);

  const handleOpenTerminal = useCallback(() => {
    window.dispatchEvent(new CustomEvent("portfolio:open-terminal"));
  }, []);

  const value = useMemo(
    () => ({ open, close, toggle, isOpen }),
    [open, close, toggle, isOpen]
  );

  return (
    <CommandPaletteContext.Provider value={value}>
      {children}
      <CommandPalette
        isOpen={isOpen}
        onClose={close}
        onOpenProject={onOpenProject}
        onSetTheme={setTheme}
        onOpenTerminal={handleOpenTerminal}
      />
    </CommandPaletteContext.Provider>
  );
}

export function useCommandPalette() {
  const ctx = useContext(CommandPaletteContext);
  if (!ctx) {
    throw new Error("useCommandPalette must be used within CommandPaletteProvider");
  }
  return ctx;
}

export type { Project };
