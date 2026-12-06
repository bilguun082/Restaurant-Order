"use client";

import { useState, useEffect, useCallback } from "react";
import { ThemeId, THEME_PALETTES } from "@/types/theme";

const STORAGE_KEY = "tavolapos-theme";

/**
 * Manages the active color palette and syncs it to <html data-theme="...">.
 * Persists user selection across reloads via localStorage.
 */
export function useTheme() {
  const [themeId, setThemeId] = useState<ThemeId>("warm-bistro");

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY) as ThemeId | null;
    const isValid = saved && THEME_PALETTES.some((p) => p.id === saved);
    const initial: ThemeId = isValid ? saved : "warm-bistro";
    setThemeId(initial);
    document.documentElement.setAttribute("data-theme", initial);
  }, []);

  const handleSelectTheme = useCallback((nextTheme: ThemeId) => {
    setThemeId(nextTheme);
    document.documentElement.setAttribute("data-theme", nextTheme);
    window.localStorage.setItem(STORAGE_KEY, nextTheme);
  }, []);

  const currentPalette =
    THEME_PALETTES.find((p) => p.id === themeId) || THEME_PALETTES[0];

  return {
    themeId,
    currentPalette,
    palettes: THEME_PALETTES,
    handleSelectTheme,
  };
}
