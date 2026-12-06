"use client";

import { useContext } from "react";
import { LanguageContext, LanguageContextValue } from "@/contexts/LanguageContext";

/**
 * Provides reactive access to the active locale, translation dictionary, and setter.
 */
export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}
