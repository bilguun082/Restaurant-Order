"use client";

import React, { useState, useRef, useEffect } from "react";
import { Palette, Check } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";
import { useLanguage } from "@/hooks/useLanguage";

export const ThemeSwitcher: React.FC = () => {
  const { themeId, currentPalette, palettes, handleSelectTheme } = useTheme();
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Close popover when clicking outside or pressing Escape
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
        aria-label="Switch color palette"
        className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-xl border border-subtle bg-surface hover:bg-surface-muted text-xs font-semibold text-ink transition shadow-sm"
      >
        <Palette className="w-3.5 h-3.5 text-brand-600" />
        <span className="hidden sm:inline">{currentPalette.name}</span>
        <span className="flex items-center -space-x-1">
          {currentPalette.swatches.map((hex, i) => (
            <span
              key={i}
              className="w-2.5 h-2.5 rounded-full ring-1 ring-surface"
              style={{ backgroundColor: hex }}
            />
          ))}
        </span>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-72 rounded-2xl bg-surface border border-subtle shadow-xl p-2 z-50 animate-in fade-in zoom-in-95 duration-150">
          <div className="px-2.5 py-1.5 border-b border-subtle mb-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-ink-muted">
              {t.nav.colorPalette}
            </span>
          </div>

          <div className="space-y-1">
            {palettes.map((palette) => {
              const isSelected = palette.id === themeId;
              return (
                <button
                  key={palette.id}
                  type="button"
                  onClick={() => {
                    handleSelectTheme(palette.id);
                    setIsOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-2.5 py-2 rounded-xl text-left transition ${
                    isSelected
                      ? "bg-brand-50 text-brand-700"
                      : "hover:bg-surface-muted text-ink"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <div className="flex items-center -space-x-1.5 shrink-0">
                      {palette.swatches.map((hex, idx) => (
                        <span
                          key={idx}
                          className="w-4 h-4 rounded-full ring-2 ring-surface shadow-sm"
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                    </div>
                    <div>
                      <span className="text-xs font-bold block leading-tight">
                        {palette.name}
                      </span>
                      <span className="text-[11px] text-ink-muted block">
                        {palette.description}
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

export default ThemeSwitcher;
