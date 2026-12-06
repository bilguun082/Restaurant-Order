"use client";

import React from "react";
import { Category } from "@/types";
import { Search, Plus, RefreshCw, LayoutGrid, List } from "lucide-react";
import { Button } from "@/components/common/Button";
import { useLanguage } from "@/hooks/useLanguage";

export interface MenuHeaderTabsProps {
  categories: Category[];
  selectedCategory: string;
  onCategoryChange: (categoryId: string) => void;
  availabilityFilter: string;
  onAvailabilityChange: (status: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  viewMode: "editorial" | "table";
  onViewModeChange: (mode: "editorial" | "table") => void;
  isLoading: boolean;
  onRefresh: () => void;
  onAddFood: () => void;
}

export const MenuHeaderTabs: React.FC<MenuHeaderTabsProps> = ({
  categories,
  selectedCategory,
  onCategoryChange,
  availabilityFilter,
  onAvailabilityChange,
  searchQuery,
  onSearchChange,
  viewMode,
  onViewModeChange,
  isLoading,
  onRefresh,
  onAddFood,
}) => {
  const { t } = useLanguage();
  const availabilityPills = [
    { value: "all", label: t.menu.allItems },
    { value: "available", label: t.menu.availableFilter },
    { value: "unavailable", label: t.menu.soldOutFilter },
  ];

  return (
    <div className="space-y-6">
      {/* Top Action Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="relative w-full sm:w-64">
          <Search className="w-3.5 h-3.5 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={t.menu.searchMenu}
            className="w-full pl-8 pr-3 py-1.5 text-xs rounded-full border border-subtle bg-surface text-ink placeholder:text-ink-muted/60 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition"
          />
        </div>

        <div className="flex items-center gap-2 ml-auto">
          {/* View Mode Switcher */}
          <div className="inline-flex rounded-xl border border-subtle bg-surface p-0.5">
            <button
              type="button"
              onClick={() => onViewModeChange("editorial")}
              title="Menu Showcase View"
              className={`p-1.5 rounded-lg transition ${
                viewMode === "editorial"
                  ? "bg-brand-600 text-white shadow-sm"
                  : "text-ink-muted hover:text-ink"
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onViewModeChange("table")}
              title="Compact Table View"
              className={`p-1.5 rounded-lg transition ${
                viewMode === "table"
                  ? "bg-brand-600 text-white shadow-sm"
                  : "text-ink-muted hover:text-ink"
              }`}
            >
              <List className="w-3.5 h-3.5" />
            </button>
          </div>

          <Button
            variant="outline"
            size="sm"
            isLoading={isLoading}
            leftIcon={<RefreshCw className="w-3.5 h-3.5" />}
            onClick={onRefresh}
          >
            {t.dashboard.refresh}
          </Button>

          <Button
            variant="primary"
            size="sm"
            leftIcon={<Plus className="w-3.5 h-3.5" />}
            onClick={onAddFood}
          >
            {t.menu.addNewFood}
          </Button>
        </div>
      </div>

      {/* Centered Editorial Title */}
      <div className="text-center space-y-4 pt-2">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-ink">
          {t.menu.theMenu}
        </h1>

        {/* Large Uppercase Category Tabs with Active Underline */}
        <div className="flex items-center justify-center flex-wrap gap-6 sm:gap-8 border-b border-subtle/60 pb-1">
          <button
            type="button"
            onClick={() => onCategoryChange("all")}
            className={`pb-2.5 text-sm sm:text-base font-semibold tracking-widest uppercase transition border-b-2 ${
              selectedCategory === "all"
                ? "border-brand-500 text-ink"
                : "border-transparent text-ink-muted hover:text-ink"
            }`}
          >
            {t.menu.all}
          </button>

          {categories.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onCategoryChange(cat.id)}
                className={`pb-2.5 text-sm sm:text-base font-semibold tracking-widest uppercase transition border-b-2 ${
                  isActive
                    ? "border-brand-500 text-ink"
                    : "border-transparent text-ink-muted hover:text-ink"
                }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>

        {/* Rounded Filter Pills */}
        <div className="flex items-center justify-center flex-wrap gap-2 pt-1">
          {availabilityPills.map((pill) => {
            const isActive = availabilityFilter === pill.value;
            return (
              <button
                key={pill.value}
                type="button"
                onClick={() => onAvailabilityChange(pill.value)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition ${
                  isActive
                    ? "bg-brand-500 text-white shadow-sm shadow-brand-500/25"
                    : "bg-surface border border-subtle text-ink-muted hover:text-ink hover:border-ink-muted/50"
                }`}
              >
                {pill.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default MenuHeaderTabs;
