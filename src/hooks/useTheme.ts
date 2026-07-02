"use client";

import { useCallback, useEffect, useState } from "react";
import { defaultTheme, getTheme, type ThemeName } from "@/data/themes";
import { TERMINAL_SHORTCUTS } from "@/lib/constants";

export function useTheme() {
  const [themeName, setThemeNameState] = useState<ThemeName>(defaultTheme);
  const [mounted, setMounted] = useState(false);

  const applyTheme = useCallback((name: ThemeName) => {
    const theme = getTheme(name);
    const root = document.documentElement;

    Object.entries(theme.vars).forEach(([key, value]) => {
      root.style.setProperty(key, value);
    });

    root.dataset.theme = name;
    root.classList.toggle("theme-matrix", theme.effects?.scanlines === true);
    root.classList.toggle("theme-phosphor", theme.effects?.phosphorGlow === true);

    localStorage.setItem(TERMINAL_SHORTCUTS.storageKeys.theme, name);
    setThemeNameState(name);
  }, []);

  useEffect(() => {
    const stored = localStorage.getItem(
      TERMINAL_SHORTCUTS.storageKeys.theme
    ) as ThemeName | null;
    applyTheme(stored && getTheme(stored) ? stored : defaultTheme);
    setMounted(true);
  }, [applyTheme]);

  const setTheme = useCallback(
    (name: ThemeName) => {
      applyTheme(name);
    },
    [applyTheme]
  );

  return { themeName, setTheme, mounted };
}
