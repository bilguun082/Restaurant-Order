"use client";

import React from "react";
import { Food } from "@/types";
import {
  UtensilsCrossed,
  Wine,
  Coffee,
  CakeSlice,
  Salad,
  Edit,
  Trash2,
  CheckCircle2,
  XCircle,
} from "lucide-react";
import { formatCurrency } from "@/utils/formatters";
import { useLanguage } from "@/hooks/useLanguage";

export interface MenuEditorialGridProps {
  foods: Food[];
  onToggleAvailability: (food: Food) => void;
  onEditFood: (food: Food) => void;
  onDeleteFood: (food: Food) => void;
}

/**
 * Selects a domain-appropriate icon for each dish based on its category name.
 */
function getCategoryIcon(categoryName?: string) {
  const lower = (categoryName || "").toLowerCase();
  if (lower.includes("drink") || lower.includes("beverage") || lower.includes("bar")) {
    return Wine;
  }
  if (lower.includes("coffee") || lower.includes("tea")) {
    return Coffee;
  }
  if (lower.includes("dessert") || lower.includes("sweet")) {
    return CakeSlice;
  }
  if (lower.includes("appetizer") || lower.includes("salad") || lower.includes("starter")) {
    return Salad;
  }
  return UtensilsCrossed;
}

export const MenuEditorialGrid: React.FC<MenuEditorialGridProps> = ({
  foods,
  onToggleAvailability,
  onEditFood,
  onDeleteFood,
}) => {
  const { t } = useLanguage();
  if (foods.length === 0) {
    return (
      <div className="bg-surface rounded-2xl border border-subtle p-12 text-center text-sm text-ink-muted">
        {t.menu.noMenuItems}
      </div>
    );
  }

  return (
    <div className="bg-surface/60 rounded-3xl border border-subtle p-6 sm:p-8 shadow-sm">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
        {foods.map((food) => {
          const Icon = getCategoryIcon(food.category?.name);
          const isSoldOut = !food.isAvailable;

          return (
            <div
              key={food.id}
              className={`group flex items-center gap-4 p-2.5 -m-2.5 rounded-2xl hover:bg-surface-muted/60 transition-colors ${
                isSoldOut ? "opacity-60" : ""
              }`}
            >
              {/* Left Square Thumbnail Badge */}
              <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-gradient-to-br from-brand-500/20 via-brand-600/10 to-surface-muted border border-subtle flex items-center justify-center shrink-0 shadow-sm overflow-hidden">
                <Icon className="w-6 h-6 text-brand-600" />
                {isSoldOut && (
                  <span className="absolute inset-x-0 bottom-0 bg-rose-600/90 text-white text-[9px] font-bold uppercase tracking-wider text-center py-0.5">
                    {t.menu.soldOut}
                  </span>
                )}
              </div>

              {/* Right Content: Title + Dotted Leader + Price & Inline Controls */}
              <div className="flex-1 min-w-0 space-y-1.5">
                {/* Top Row: Uppercase Name ...... Bold Accent Price */}
                <div className="flex items-baseline">
                  <h3 className="text-sm font-bold uppercase tracking-wide text-ink truncate">
                    {food.name}
                  </h3>
                  <div className="flex-1 border-b border-dotted border-subtle mx-2.5 min-w-[20px]" />
                  <span className="text-sm font-extrabold text-brand-600 tabular-nums shrink-0">
                    {formatCurrency(food.price)}
                  </span>
                </div>

                {/* Bottom Row: Category Subtitle & Management Controls */}
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs text-ink-muted uppercase tracking-wider font-medium truncate">
                    {food.category?.name || t.menu.uncategorized}
                  </span>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => onToggleAvailability(food)}
                      title={food.isAvailable ? t.menu.soldOut : t.menu.available}
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold border transition ${
                        food.isAvailable
                          ? "bg-emerald-500/10 text-emerald-600 border-emerald-500/25 hover:bg-emerald-500/20"
                          : "bg-rose-500/10 text-rose-600 border-rose-500/25 hover:bg-rose-500/20"
                      }`}
                    >
                      {food.isAvailable ? (
                        <>
                          <CheckCircle2 className="w-3 h-3" />
                          {t.menu.available}
                        </>
                      ) : (
                        <>
                          <XCircle className="w-3 h-3" />
                          {t.menu.soldOut}
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => onEditFood(food)}
                      aria-label={`Edit ${food.name}`}
                      className="p-1.5 rounded-lg text-ink-muted hover:text-ink hover:bg-surface border border-transparent hover:border-subtle transition"
                    >
                      <Edit className="w-3.5 h-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onDeleteFood(food)}
                      aria-label={`Delete ${food.name}`}
                      className="p-1.5 rounded-lg text-ink-muted hover:text-rose-600 hover:bg-rose-500/10 transition"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MenuEditorialGrid;
