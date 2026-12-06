"use client";

import React from "react";
import { Food } from "@/types";
import { Edit, Trash2, CheckCircle2, XCircle } from "lucide-react";
import { Button } from "@/components/common/Button";
import { formatCurrency } from "@/utils/formatters";
import { useLanguage } from "@/hooks/useLanguage";

export interface FoodTableProps {
  foods: Food[];
  onToggleAvailability: (food: Food) => void;
  onEditFood: (food: Food) => void;
  onDeleteFood: (food: Food) => void;
}

export const FoodTable: React.FC<FoodTableProps> = ({
  foods,
  onToggleAvailability,
  onEditFood,
  onDeleteFood,
}) => {
  const { t } = useLanguage();
  return (
    <div className="bg-surface rounded-2xl border border-subtle shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-surface-muted/80 border-b border-subtle text-ink-muted font-bold uppercase tracking-wider">
            <tr>
              <th className="px-6 py-4">{t.menu.itemName}</th>
              <th className="px-6 py-4">{t.menu.category}</th>
              <th className="px-6 py-4">{t.menu.price}</th>
              <th className="px-6 py-4">{t.menu.availability}</th>
              <th className="px-6 py-4 text-right">{t.menu.actions}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-subtle">
            {foods.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-12 text-center text-ink-muted">
                  {t.menu.noMenuItems}
                </td>
              </tr>
            ) : (
              foods.map((food) => (
                <tr key={food.id} className="hover:bg-surface-muted/50 transition-colors">
                  <td className="px-6 py-4">
                    <span className="font-bold text-ink text-sm block">
                      {food.name}
                    </span>
                    <span className="text-[11px] text-ink-muted font-mono">
                      #{food.id.slice(-6)}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    <span className="inline-block px-2.5 py-1 rounded-lg bg-surface-muted font-semibold text-ink">
                      {food.category?.name || "Uncategorized"}
                    </span>
                  </td>

                  <td className="px-6 py-4 font-extrabold text-ink text-sm tabular-nums">
                    {formatCurrency(food.price)}
                  </td>

                  <td className="px-6 py-4">
                    <button
                      type="button"
                      onClick={() => onToggleAvailability(food)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold cursor-pointer transition border ${
                        food.isAvailable
                          ? "bg-emerald-500/10 text-emerald-600 border-emerald-500/25 hover:bg-emerald-500/20"
                          : "bg-rose-500/10 text-rose-600 border-rose-500/25 hover:bg-rose-500/20"
                      }`}
                    >
                      {food.isAvailable ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          {t.menu.available}
                        </>
                      ) : (
                        <>
                          <XCircle className="w-3.5 h-3.5" />
                          {t.menu.soldOut}
                        </>
                      )}
                    </button>
                  </td>

                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        leftIcon={<Edit className="w-3.5 h-3.5" />}
                        onClick={() => onEditFood(food)}
                      >
                        {t.menu.edit}
                      </Button>

                      <Button
                        size="sm"
                        variant="ghost"
                        leftIcon={<Trash2 className="w-3.5 h-3.5 text-rose-500" />}
                        onClick={() => onDeleteFood(food)}
                        className="hover:bg-rose-500/10 hover:text-rose-600"
                      >
                        {t.menu.delete}
                      </Button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default FoodTable;
