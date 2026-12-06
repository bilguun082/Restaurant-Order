"use client";

import React from "react";
import { Table } from "@/types";
import { Users, ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/common/Badge";
import { formatCurrency } from "@/utils/formatters";
import { calculateTotalItemsCount } from "@/utils/calculations";

export interface TableCardProps {
  table: Table;
  onSelectTable: (table: Table) => void;
  onToggleStatus: (table: Table) => void;
}

export const TableCard: React.FC<TableCardProps> = ({
  table,
  onSelectTable,
  onToggleStatus,
}) => {
  const isOccupied = table.status === "occupied";
  const isAvailable = table.status === "available";
  const isReserved = table.status === "reserved";

  const activeOrder = table.orders && table.orders.length > 0 ? table.orders[0] : null;

  // Semantic styling tokens based on table state
  const borderStyles = isOccupied
    ? "border-amber-400 ring-2 ring-amber-400/20 bg-amber-50/20"
    : isAvailable
    ? "border-emerald-200 hover:border-emerald-400 bg-white"
    : "border-blue-200 hover:border-blue-400 bg-blue-50/20";

  const badgeVariant = isOccupied ? "warning" : isAvailable ? "success" : "info";

  return (
    <div
      onClick={() => onSelectTable(table)}
      className={`rounded-2xl border-2 p-5 shadow-sm transition-all duration-200 cursor-pointer hover:shadow-md hover:-translate-y-0.5 flex flex-col justify-between min-h-[220px] ${borderStyles}`}
    >
      {/* Top Header: Table Number & Status Badge */}
      <div>
        <div className="flex items-start justify-between">
          <div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block">
              Table
            </span>
            <h3 className="text-3xl font-black text-slate-900 leading-none">
              {table.tableNumber}
            </h3>
          </div>

          <Badge variant={badgeVariant} dot>
            {table.status}
          </Badge>
        </div>

        <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-2">
          <Users className="w-3.5 h-3.5" />
          <span>Capacity: {table.capacity} guests</span>
        </div>
      </div>

      {/* Middle Section: Active Order Details or Empty State */}
      <div className="my-3 py-2 border-t border-slate-100">
        {isOccupied && activeOrder ? (
          <div className="space-y-1">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-700 truncate max-w-[130px]">
                {activeOrder.guest?.name || "Walk-in Guest"}
              </span>
              <span className="font-bold text-amber-700 text-sm">
                {formatCurrency(activeOrder.totalAmount)}
              </span>
            </div>
            <p className="text-[11px] text-slate-500">
              {calculateTotalItemsCount(activeOrder.items || [])} items ordered
            </p>
          </div>
        ) : isReserved ? (
          <div className="flex items-center justify-between">
            <span className="text-xs text-blue-700 font-medium">Table is Reserved</span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onToggleStatus(table);
              }}
              className="text-[11px] font-semibold text-blue-600 underline hover:text-blue-800"
            >
              Seat / Free
            </button>
          </div>
        ) : (
          <div className="text-xs text-slate-400 italic">
            Ready for walk-in or new order
          </div>
        )}
      </div>

      {/* Bottom CTA Action Bar */}
      <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
        {isOccupied ? (
          <span className="text-xs font-bold text-amber-700 flex items-center gap-1">
            View Bill & Settle
            <ArrowUpRight className="w-3.5 h-3.5" />
          </span>
        ) : (
          <span className="text-xs font-bold text-emerald-700 flex items-center gap-1">
            + Start Order
          </span>
        )}

        {isAvailable && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleStatus(table);
            }}
            className="text-[10px] text-slate-400 hover:text-slate-600 uppercase font-bold tracking-wider"
          >
            Set Reserved
          </button>
        )}
      </div>
    </div>
  );
};

export default TableCard;
