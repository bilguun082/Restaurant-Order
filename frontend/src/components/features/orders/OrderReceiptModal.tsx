"use client";

import React from "react";
import { Order, OrderStatus } from "@/types";
import { Printer } from "lucide-react";
import { Modal } from "@/components/common/Modal";
import { Button } from "@/components/common/Button";
import { Badge, BadgeVariant } from "@/components/common/Badge";
import { formatCurrency, formatDateTime } from "@/utils/formatters";

export interface OrderReceiptModalProps {
  isOpen: boolean;
  onClose: () => void;
  order: Order | null;
}

export const OrderReceiptModal: React.FC<OrderReceiptModalProps> = ({
  isOpen,
  onClose,
  order,
}) => {
  if (!order) return null;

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

  const handlePrint = () => {
    window.print();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`Bill Receipt #${order.id.slice(-6)}`}
      description="Itemized bill with snapshot pricing and tax details."
      maxWidth="md"
    >
      <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
        {/* Printable Header */}
        <div className="text-center border-b border-dashed border-slate-200 pb-4">
          <h4 className="font-black text-lg tracking-tight text-slate-900">
            TAVOLA RESTAURANT
          </h4>
          <p className="text-xs text-slate-400 mt-0.5">
            Full-Stack POS & Table Ordering System
          </p>
          <div className="mt-2 text-xs text-slate-500 flex justify-center gap-4">
            <span>Table: <strong>#{order.table?.tableNumber}</strong></span>
            <span>Guest: <strong>{order.guest?.name}</strong></span>
          </div>
          <span className="text-[11px] text-slate-400 block mt-1">
            {formatDateTime(order.createdAt)}
          </span>
        </div>

        {/* Itemized list */}
        <div className="space-y-2 border-b border-dashed border-slate-200 pb-4">
          {order.items?.map((item) => (
            <div key={item.id} className="flex justify-between text-xs">
              <div>
                <span className="font-semibold text-slate-800">
                  {item.quantity}x {item.food?.name || "Dish"}
                </span>
                {item.notes && (
                  <p className="text-[11px] text-slate-400 italic">
                    Note: {item.notes}
                  </p>
                )}
              </div>
              <span className="font-bold text-slate-900">
                {formatCurrency(item.unitPrice * item.quantity)}
              </span>
            </div>
          ))}
        </div>

        {/* Totals Breakdown */}
        <div className="space-y-1.5 text-xs text-slate-600">
          <div className="flex justify-between">
            <span>Subtotal:</span>
            <span className="font-semibold">{formatCurrency(order.totalAmount)}</span>
          </div>
          <div className="flex justify-between">
            <span>Tax (Included):</span>
            <span className="font-semibold">{formatCurrency(0)}</span>
          </div>
          <div className="flex justify-between text-base font-black text-slate-900 pt-2 border-t border-slate-200">
            <span>Total Due:</span>
            <span>{formatCurrency(order.totalAmount)}</span>
          </div>
        </div>

        <div className="text-center pt-2">
          <Badge variant={getBadgeVariant(order.status)}>
            Status: {order.status}
          </Badge>
        </div>
      </div>

      {/* Modal Actions */}
      <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-end gap-3">
        <Button
          type="button"
          variant="outline"
          leftIcon={<Printer className="w-3.5 h-3.5" />}
          onClick={handlePrint}
        >
          Print Receipt
        </Button>

        <Button type="button" variant="secondary" onClick={onClose}>
          Done
        </Button>
      </div>
    </Modal>
  );
};

export default OrderReceiptModal;
