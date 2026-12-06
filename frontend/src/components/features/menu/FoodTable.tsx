"use client";

import React from "react";
import { Food } from "@/types";
import { Edit, Trash2, CheckCircle2, XCircle } from "lucide-react";
import { Badge } from "@/components/common/Badge";
import { Button } from "@/components/common/Button";
import { formatCurrency } from "@/utils/formatters";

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
  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-50/80 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider">
            <tr>
              <th className="px-6 py-4">Item Name</th>
              <th className="px-6 py-4">Category</th>
              <th className="px-6 py-4">Price</th>
              <th className="px-6 py-4">Availability</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {foods.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-12 text-center text-slate-400">
                  No food items match your filter criteria.
                </td>
              </tr>
            ) : (
              foods.map((food) => (
                <tr key={food.id} className="hover:bg-slate-50/60 transition-colors">
                  <td className="px-6 py-4">
                    <span className="font-bold text-slate-800 text-sm block">
                      {food.name}
                    </span>
                    <span className="text-[11px] text-slate-400 font-mono">
                      #{food.id.slice(-6)}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    <span className="inline-block px-2.5 py-1 rounded-lg bg-slate-100 font-semibold text-slate-700">
                      {food.category?.name || "Uncategorized"}
                    </span>
                  </td>

                  <td className="px-6 py-4 font-extrabold text-slate-900 text-sm">
                    {formatCurrency(food.price)}
                  </td>

                  <td className="px-6 py-4">
                    <button
                      type="button"
                      onClick={() => onToggleAvailability(food)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold cursor-pointer transition ${
                        food.isAvailable
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100"
                          : "bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100"
                      }`}
                    >
                      {food.isAvailable ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                          Available
                        </>
                      ) : (
                        <>
                          <XCircle className="w-3.5 h-3.5 text-rose-600" />
                          Sold Out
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
                        Edit
                      </Button>

                      <Button
                        size="sm"
                        variant="ghost"
                        leftIcon={<Trash2 className="w-3.5 h-3.5 text-rose-500" />}
                        onClick={() => onDeleteFood(food)}
                        className="hover:bg-rose-50 hover:text-rose-700"
                      >
                        Delete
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
