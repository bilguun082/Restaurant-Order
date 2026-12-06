"use client";

import React, { useState, useRef, useEffect } from "react";
import { Globe, Check } from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";

export const LanguageSwitcher: React.FC = () => {
  const { locale, currentLanguage, languages, t, setLocale } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label={t.nav.language}
        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-subtle bg-surface hover:bg-surface-muted text-xs font-semibold text-ink transition shadow-sm"
      >
        <Globe className="w-3.5 h-3.5 text-brand-600" />
        <span>{currentLanguage.shortCode}</span>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-56 rounded-2xl bg-surface border border-subtle shadow-xl p-2 z-50 animate-in fade-in zoom-in-95 duration-150">
          <div className="px-2.5 py-1.5 border-b border-subtle mb-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-ink-muted">
              {t.nav.language}
            </span>
          </div>

          <div className="space-y-1">
            {languages.map((lang) => {
              const isSelected = lang.code === locale;
              return (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => {
                    setLocale(lang.code);
                    setIsOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-2.5 py-2 rounded-xl text-left transition ${
                    isSelected
                      ? "bg-brand-50 text-brand-700"
                      : "hover:bg-surface-muted text-ink"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className="w-7 text-center py-0.5 rounded-md bg-surface-muted text-[10px] font-bold text-ink-muted border border-subtle">
                      {lang.shortCode}
                    </span>
                    <div>
                      <span className="text-xs font-bold block leading-tight">
                        {lang.nativeName}
                      </span>
                      <span className="text-[11px] text-ink-muted block">
                        {lang.name}
                      </span>
                    </div>
                  </div>
                  {isSelected && <Check className="w-4 h-4 text-brand-600 shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default LanguageSwitcher;
