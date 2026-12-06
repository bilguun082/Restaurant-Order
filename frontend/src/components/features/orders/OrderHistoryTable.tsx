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
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-50/80 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider">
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
          <tbody className="divide-y divide-slate-100">
            {orders.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-6 py-12 text-center text-slate-400">
                  No orders found matching this filter criteria.
                </td>
              </tr>
            ) : (
              orders.map((order) => (
                <tr key={order.id} className="hover:bg-slate-50/60 transition-colors">
                  <td className="px-6 py-4">
                    <span className="font-mono font-bold text-slate-800 block">
                      #{order.id.slice(-6)}
                    </span>
                    <span className="text-[11px] text-slate-400 flex items-center gap-1 mt-0.5">
                      <Calendar className="w-3 h-3" />
                      {formatDateTime(order.createdAt)}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 font-bold text-slate-800">
                      Table {order.table?.tableNumber || "N/A"}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    <span className="font-semibold text-slate-700 block">
                      {order.guest?.name || "Walk-in Guest"}
                    </span>
                    {order.guest?.phone && (
                      <span className="text-[11px] text-slate-400 block">
                        {order.guest.phone}
                      </span>
                    )}
                  </td>

                  <td className="px-6 py-4 font-medium text-slate-600">
                    {calculateTotalItemsCount(order.items || [])} items
                  </td>

                  <td className="px-6 py-4 font-extrabold text-slate-900 text-sm">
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
                      leftIcon={<Receipt className="w-3.5 h-3.5 text-slate-400" />}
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
