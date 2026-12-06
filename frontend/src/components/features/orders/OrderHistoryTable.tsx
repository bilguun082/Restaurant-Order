"use client";

import React from "react";
import { Order, OrderStatus } from "@/types";
import { Receipt, Calendar } from "lucide-react";
import { Badge, BadgeVariant } from "@/components/common/Badge";
import { Button } from "@/components/common/Button";
import { formatCurrency, formatDateTime } from "@/utils/formatters";
import { calculateTotalItemsCount } from "@/utils/calculations";

export interface OrderHistoryTableProps {
  orders: Order[];
  onViewReceipt: (order: Order) => void;
}

export const OrderHistoryTable: React.FC<OrderHistoryTableProps> = ({
  orders,
  onViewReceipt,
}) => {
  const getBadgeVariant = (status: OrderStatus): BadgeVariant => {
    switch (status) {
      case "open":
        return "warning";
      case "in_progress":
        return "info";
      case "completed":
        return "success";
      case "cancelled":
        return "danger";
      default:
        return "neutral";
    }
  };

  return (
    <div className="bg-surface rounded-2xl border border-subtle shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-surface-muted/80 border-b border-subtle text-ink-muted font-bold uppercase tracking-wider">
            <tr>
              <th className="px-6 py-4">Order ID & Date</th>
              <th className="px-6 py-4">Table</th>
              <th className="px-6 py-4">Guest</th>
              <th className="px-6 py-4">Items Count</th>
              <th className="px-6 py-4">Total Amount</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4 text-right">Receipt / Bill</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-subtle">
            {orders.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-6 py-12 text-center text-ink-muted">
                  No orders found matching this filter criteria.
                </td>
              </tr>
            ) : (
              orders.map((order) => (
                <tr key={order.id} className="hover:bg-surface-muted/50 transition-colors">
                  <td className="px-6 py-4">
                    <span className="font-mono font-bold text-ink block">
                      #{order.id.slice(-6)}
                    </span>
                    <span className="text-[11px] text-ink-muted flex items-center gap-1 mt-0.5">
                      <Calendar className="w-3 h-3" />
                      {formatDateTime(order.createdAt)}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-surface-muted font-bold text-ink">
                      Table {order.table?.tableNumber || "N/A"}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    <span className="font-semibold text-ink block">
                      {order.guest?.name || "Walk-in Guest"}
                    </span>
                    {order.guest?.phone && (
                      <span className="text-[11px] text-ink-muted block">
                        {order.guest.phone}
                      </span>
                    )}
                  </td>

                  <td className="px-6 py-4 font-medium text-ink-muted tabular-nums">
                    {calculateTotalItemsCount(order.items || [])} items
                  </td>

                  <td className="px-6 py-4 font-extrabold text-ink text-sm tabular-nums">
                    {formatCurrency(order.totalAmount)}
                  </td>

                  <td className="px-6 py-4">
                    <Badge variant={getBadgeVariant(order.status)}>
                      {order.status}
                    </Badge>
                  </td>

                  <td className="px-6 py-4 text-right">
                    <Button
                      size="sm"
                      variant="outline"
                      leftIcon={<Receipt className="w-3.5 h-3.5 text-ink-muted" />}
                      onClick={() => onViewReceipt(order)}
                    >
                      View Bill
                    </Button>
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

export default OrderHistoryTable;
