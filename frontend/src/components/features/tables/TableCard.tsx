"use client";

import React from "react";
import { Table } from "@/types";
import { Users, ArrowUpRight, UserCheck } from "lucide-react";
import { Badge } from "@/components/common/Badge";
import { formatCurrency } from "@/utils/formatters";
import { calculateTotalItemsCount } from "@/utils/calculations";
import { useLanguage } from "@/hooks/useLanguage";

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
  const { t } = useLanguage();
  const isOccupied = table.status === "occupied";
  const isAvailable = table.status === "available";
  const isReserved = table.status === "reserved";
  const statusLabel = isOccupied
    ? t.dashboard.occupied
    : isAvailable
    ? t.dashboard.available
    : t.dashboard.reserved;

  const activeOrder = table.orders && table.orders.length > 0 ? table.orders[0] : null;

  const borderStyles = isOccupied
    ? "border-amber-500/70 ring-2 ring-amber-500/15 bg-amber-500/[0.04]"
    : isAvailable
    ? "border-emerald-500/35 hover:border-emerald-500/70 bg-surface"
    : "border-blue-500/40 hover:border-blue-500/70 bg-blue-500/[0.04]";

  const accentBarStyles = isOccupied
    ? "bg-amber-500"
    : isAvailable
    ? "bg-emerald-500"
    : "bg-blue-500";

  const badgeVariant = isOccupied ? "warning" : isAvailable ? "success" : "info";

  return (
    <div
      onClick={() => onSelectTable(table)}
      className={`relative overflow-hidden rounded-2xl border-2 p-5 shadow-sm transition-all duration-200 cursor-pointer hover:shadow-lg hover:-translate-y-0.5 flex flex-col justify-between min-h-[225px] ${borderStyles}`}
    >
      {/* Top status accent strip */}
      <div className={`absolute inset-x-0 top-0 h-1 ${accentBarStyles}`} />

      {/* Top Header: Table Number & Status Badge */}
      <div className="pt-1">
        <div className="flex items-start justify-between">
          <div>
            <span className="text-[11px] font-bold text-ink-muted uppercase tracking-widest block">
              {t.dashboard.tableLabel}
            </span>
            <h3 className="text-3xl font-black text-ink leading-none tabular-nums mt-0.5">
              {table.tableNumber}
            </h3>
          </div>

          <Badge variant={badgeVariant} dot>
            {statusLabel}
          </Badge>
        </div>

        <div className="inline-flex items-center gap-1.5 text-xs text-ink-muted bg-surface-muted px-2.5 py-1 rounded-lg mt-3">
          <Users className="w-3.5 h-3.5" />
          <span className="font-medium">{t.dashboard.seatsLabel} {table.capacity}</span>
        </div>
      </div>

      {/* Middle Section: Active Order Details or Empty State */}
      <div className="my-3 py-2.5 border-t border-subtle">
        {isOccupied && activeOrder ? (
          <div className="space-y-1">
            <div className="flex items-center justify-between text-xs gap-2">
              <span className="font-semibold text-ink truncate flex items-center gap-1.5">
                <UserCheck className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                {activeOrder.guest?.name || t.dashboard.walkInGuest}
              </span>
              <span className="font-extrabold text-amber-600 text-sm tabular-nums shrink-0">
                {formatCurrency(activeOrder.totalAmount)}
              </span>
            </div>
            <p className="text-[11px] text-ink-muted">
              {calculateTotalItemsCount(activeOrder.items || [])} {t.dashboard.itemsOrdered}
            </p>
          </div>
        ) : isReserved ? (
          <div className="flex items-center justify-between">
            <span className="text-xs text-blue-600 font-medium">{t.dashboard.tableReserved}</span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onToggleStatus(table);
              }}
              className="text-[11px] font-semibold text-blue-600 underline hover:opacity-80"
            >
              {t.dashboard.seatFree}
            </button>
          </div>
        ) : (
          <div className="text-xs text-ink-muted italic">
            {t.dashboard.readyForOrder}
          </div>
        )}
      </div>

      {/* Bottom CTA Action Bar */}
      <div className="pt-2 border-t border-subtle flex items-center justify-between">
        {isOccupied ? (
          <span className="text-xs font-bold text-amber-600 flex items-center gap-1">
            {t.dashboard.viewBillAndSettle}
            <ArrowUpRight className="w-3.5 h-3.5" />
          </span>
        ) : (
          <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
            {t.dashboard.startOrder}
          </span>
        )}

        {isAvailable && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleStatus(table);
            }}
            className="text-[10px] text-ink-muted hover:text-ink uppercase font-bold tracking-wider"
          >
            {t.dashboard.setReserved}
          </button>
        )}
      </div>
    </div>
  );
};

export default TableCard;
