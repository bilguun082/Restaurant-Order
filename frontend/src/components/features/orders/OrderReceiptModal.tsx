"use client";

import React from "react";
import { Order, OrderStatus } from "@/types";
import { Printer } from "lucide-react";
import { Modal } from "@/components/common/Modal";
import { Button } from "@/components/common/Button";
import { Badge, BadgeVariant } from "@/components/common/Badge";
import { formatCurrency, formatDateTime } from "@/utils/formatters";
import { useLanguage } from "@/hooks/useLanguage";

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
  const { t } = useLanguage();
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
      title={`${t.orders.billReceipt} #${order.id.slice(-6)}`}
      description={t.orders.receiptDesc}
      maxWidth="md"
    >
      <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
        <div className="text-center border-b border-dashed border-subtle pb-4">
          <h4 className="font-black text-lg tracking-tight text-ink">
            TAVOLA RESTAURANT
          </h4>
          <p className="text-xs text-ink-muted mt-0.5">
            Full-Stack POS & Table Ordering System
          </p>
          <div className="mt-2 text-xs text-ink-muted flex justify-center gap-4">
            <span>Table: <strong className="text-ink">#{order.table?.tableNumber}</strong></span>
            <span>Guest: <strong className="text-ink">{order.guest?.name}</strong></span>
          </div>
          <span className="text-[11px] text-ink-muted block mt-1">
            {formatDateTime(order.createdAt)}
          </span>
        </div>

        <div className="space-y-2 border-b border-dashed border-subtle pb-4">
          {order.items?.map((item) => (
            <div key={item.id} className="flex justify-between text-xs">
              <div>
                <span className="font-semibold text-ink">
                  {item.quantity}x {item.food?.name || "Dish"}
                </span>
                {item.notes && (
                  <p className="text-[11px] text-ink-muted italic">
                    Note: {item.notes}
                  </p>
                )}
              </div>
              <span className="font-bold text-ink tabular-nums">
                {formatCurrency(item.unitPrice * item.quantity)}
              </span>
            </div>
          ))}
        </div>

        <div className="space-y-1.5 text-xs text-ink-muted">
          <div className="flex justify-between">
            <span>{t.orders.subtotal}</span>
            <span className="font-semibold text-ink tabular-nums">{formatCurrency(order.totalAmount)}</span>
          </div>
          <div className="flex justify-between">
            <span>{t.orders.taxIncluded}</span>
            <span className="font-semibold text-ink tabular-nums">{formatCurrency(0)}</span>
          </div>
          <div className="flex justify-between text-base font-black text-ink pt-2 border-t border-subtle">
            <span>{t.orders.totalDue}</span>
            <span className="tabular-nums">{formatCurrency(order.totalAmount)}</span>
          </div>
        </div>

        <div className="text-center pt-2">
          <Badge variant={getBadgeVariant(order.status)}>
            {t.orders.statusPrefix} {order.status}
          </Badge>
        </div>
      </div>

      <div className="p-4 bg-surface-muted/50 border-t border-subtle flex items-center justify-end gap-3">
        <Button
          type="button"
          variant="outline"
          leftIcon={<Printer className="w-3.5 h-3.5" />}
          onClick={handlePrint}
        >
          {t.orders.printReceipt}
        </Button>

        <Button type="button" variant="secondary" onClick={onClose}>
          {t.orders.done}
        </Button>
      </div>
    </Modal>
  );
};

export default OrderReceiptModal;
