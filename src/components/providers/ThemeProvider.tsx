"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";
import { useTheme } from "@/hooks/useTheme";
import type { ThemeName } from "@/data/themes";

interface ThemeContextValue {
  themeName: ThemeName;
  setTheme: (name: ThemeName) => void;
  mounted: boolean;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const { themeName, setTheme, mounted } = useTheme();

  const value = useMemo(
    () => ({ themeName, setTheme, mounted }),
    [themeName, setTheme, mounted]
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useThemeContext() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useThemeContext must be used within ThemeProvider");
  }
  return ctx;
}
