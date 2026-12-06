"use client";

import React from "react";
import { Table } from "@/types";
import { TableCard } from "./TableCard";

export interface TableGridProps {
  tables: Table[];
  onSelectTable: (table: Table) => void;
  onToggleStatus: (table: Table) => void;
}

export const TableGrid: React.FC<TableGridProps> = ({
  tables,
  onSelectTable,
  onToggleStatus,
}) => {
  return (
    <div className="space-y-4">
      {/* Visual Status Legend */}
      <div className="flex items-center gap-4 text-xs font-medium text-slate-600 px-1">
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-emerald-500 shadow-sm shadow-emerald-500/50" />
          Green = Available
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-amber-500 shadow-sm shadow-amber-500/50" />
          Orange = Occupied
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-blue-500 shadow-sm shadow-blue-500/50" />
          Blue = Reserved
        </span>
      </div>

      {/* Grid of Tables */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {tables.map((table) => (
          <TableCard
            key={table.id}
            table={table}
            onSelectTable={onSelectTable}
            onToggleStatus={onToggleStatus}
          />
        ))}
      </div>
    </div>
  );
};

export default TableGrid;
