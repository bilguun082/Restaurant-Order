"use client";

import React, { createContext, useState, useEffect, useCallback } from "react";
import { Locale, LANGUAGES, LanguageOption } from "@/types/i18n";
import { TRANSLATIONS, TranslationDictionary } from "@/locales/translations";

const STORAGE_KEY = "tavolapos-locale";

export interface LanguageContextValue {
  locale: Locale;
  currentLanguage: LanguageOption;
  languages: LanguageOption[];
  t: TranslationDictionary;
  setLocale: (nextLocale: Locale) => void;
}

export const LanguageContext = createContext<LanguageContextValue | undefined>(
  undefined
);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [locale, setLocaleState] = useState<Locale>("en");

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY) as Locale | null;
    const isValid = saved && LANGUAGES.some((l) => l.code === saved);
    const initial: Locale = isValid ? saved : "en";
    setLocaleState(initial);
    document.documentElement.lang = initial;
  }, []);

  const setLocale = useCallback((nextLocale: Locale) => {
    setLocaleState(nextLocale);
    document.documentElement.lang = nextLocale;
    window.localStorage.setItem(STORAGE_KEY, nextLocale);
  }, []);

  const currentLanguage =
    LANGUAGES.find((l) => l.code === locale) || LANGUAGES[0];

  const value: LanguageContextValue = {
    locale,
    currentLanguage,
    languages: LANGUAGES,
    t: TRANSLATIONS[locale],
    setLocale,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};
