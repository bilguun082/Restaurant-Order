"use client";

import React, { useState } from "react";
import { Order, Table, Food } from "@/types";
import { X, CheckCircle, Plus, Trash2, AlertCircle } from "lucide-react";
import { Badge } from "@/components/common/Badge";
import { Button } from "@/components/common/Button";
import { formatCurrency, formatTimeOnly } from "@/utils/formatters";
import { apiService } from "@/services/api";
import { useLanguage } from "@/hooks/useLanguage";

export interface OrderSummaryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  order: Order | null;
  table: Table | null;
  foods: Food[];
  onOrderUpdated: () => void;
  onSettleBill: (orderId: string) => Promise<void>;
}

export const OrderSummaryDrawer: React.FC<OrderSummaryDrawerProps> = ({
  isOpen,
  onClose,
  order,
  table,
  foods,
  onOrderUpdated,
  onSettleBill,
}) => {
  const { t } = useLanguage();
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isAddingItem, setIsAddingItem] = useState<boolean>(false);
  const [selectedFoodId, setSelectedFoodId] = useState<string>("");
  const [quantity, setQuantity] = useState<number>(1);
  const [itemNotes, setItemNotes] = useState<string>("");

  if (!isOpen || !table || !order) return null;

  const handleSettle = async () => {
    if (!confirm(t.orders.settleConfirm)) {
      return;
    }

    setIsLoading(true);
    setErrorMessage(null);
    try {
      await onSettleBill(order.id);
      onClose();
    } catch (err: any) {
      setErrorMessage(err.message || t.orders.genericError);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFoodId) return;

    setIsLoading(true);
    setErrorMessage(null);
    try {
      const existingItems = order.items.map((i) => ({
        foodId: i.foodId,
        quantity: i.quantity,
        notes: i.notes || undefined,
      }));

      const existingIdx = existingItems.findIndex((i) => i.foodId === selectedFoodId);
      if (existingIdx > -1) {
        existingItems[existingIdx].quantity += quantity;
        if (itemNotes.trim()) {
          existingItems[existingIdx].notes = itemNotes.trim();
        }
      } else {
        existingItems.push({
          foodId: selectedFoodId,
          quantity,
          notes: itemNotes.trim() || undefined,
        });
      }

      await apiService.updateOrder(order.id, { items: existingItems });

      setIsAddingItem(false);
      setSelectedFoodId("");
      setQuantity(1);
      setItemNotes("");
      onOrderUpdated();
    } catch (err: any) {
      setErrorMessage(err.message || t.orders.genericError);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRemoveItem = async (foodId: string) => {
    setIsLoading(true);
    setErrorMessage(null);
    try {
      const newItems = order.items
        .filter((i) => i.foodId !== foodId)
        .map((i) => ({
          foodId: i.foodId,
          quantity: i.quantity,
          notes: i.notes || undefined,
        }));

      if (newItems.length === 0) {
        throw new Error(t.orders.cannotRemoveLastItem);
      }

      await apiService.updateOrder(order.id, { items: newItems });
      onOrderUpdated();
    } catch (err: any) {
      setErrorMessage(err.message || t.orders.genericError);
    } finally {
      setIsLoading(false);
    }
  };

  const availableFoods = foods.filter((f) => f.isAvailable);

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/50 backdrop-blur-sm animate-in fade-in">
      <div className="bg-surface w-full max-w-md h-full shadow-2xl border-l border-subtle flex flex-col justify-between overflow-hidden animate-in slide-in-from-right duration-200">
        {/* Header */}
        <div className="p-5 border-b border-subtle bg-surface-muted/50 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold text-ink">
                {t.dashboard.tableLabel} {table.tableNumber} — {t.orders.orderSummaryTitle}
              </h2>
              <Badge variant="warning">{order.status}</Badge>
            </div>
            <p className="text-xs text-ink-muted mt-0.5">
              {t.orders.guestCol}: <span className="font-semibold text-ink">{order.guest?.name || t.dashboard.walkInGuest}</span>
              {order.guest?.phone ? ` • ${order.guest.phone}` : ""}
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label={t.orders.closeDrawer}
            className="p-1.5 rounded-lg text-ink-muted hover:text-ink hover:bg-surface-muted transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-5 flex-1 overflow-y-auto space-y-4">
          {errorMessage && (
            <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/25 text-rose-600 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          <div className="grid grid-cols-2 gap-2 text-xs bg-surface-muted/60 p-3 rounded-xl border border-subtle">
            <div>
              <span className="text-ink-muted block">{t.orders.openedAt}</span>
              <span className="font-medium text-ink">
                {formatTimeOnly(order.createdAt)}
              </span>
            </div>
            <div>
              <span className="text-ink-muted block">{t.orders.tableCapacity}</span>
              <span className="font-medium text-ink">{table.capacity} {t.orders.guests}</span>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-ink">
                {t.orders.currentBillItems}
              </h3>
              <button
                type="button"
                onClick={() => setIsAddingItem(!isAddingItem)}
                className="text-xs font-semibold text-brand-600 hover:text-brand-700 flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" />
                {isAddingItem ? t.orders.cancelAdd : t.orders.addItems}
              </button>
            </div>

            {isAddingItem && (
              <form
                onSubmit={handleAddItem}
                className="p-3 mb-3 bg-brand-50/40 border border-brand-200 rounded-xl space-y-2.5 text-xs animate-in fade-in"
              >
                <span className="font-bold text-brand-700 block">{t.orders.addItemToOrder}</span>
                <select
                  value={selectedFoodId}
                  onChange={(e) => setSelectedFoodId(e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-subtle bg-surface text-ink text-xs font-medium"
                  required
                >
                  <option value="">{t.orders.chooseFood}</option>
                  {availableFoods.map((f) => (
                    <option key={f.id} value={f.id}>
                      {f.name} ({formatCurrency(f.price)})
                    </option>
                  ))}
                </select>

                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    <span className="text-ink-muted">{t.orders.qty}</span>
                    <input
                      type="number"
                      min="1"
                      max="20"
                      value={quantity}
                      onChange={(e) => setQuantity(Number(e.target.value))}
                      className="w-14 px-2 py-1 rounded border border-subtle bg-surface text-ink text-xs font-bold"
                    />
                  </div>
                  <input
                    type="text"
                    placeholder={t.orders.notesOptional}
                    value={itemNotes}
                    onChange={(e) => setItemNotes(e.target.value)}
                    className="flex-1 px-2 py-1 rounded border border-subtle bg-surface text-ink text-xs"
                  />
                  <button
                    type="submit"
                    disabled={isLoading || !selectedFoodId}
                    className="px-3 py-1 bg-brand-600 hover:bg-brand-700 text-white rounded font-medium disabled:opacity-50"
                  >
                    {t.orders.add}
                  </button>
                </div>
              </form>
            )}

            <div className="space-y-2 divide-y divide-subtle">
              {order.items.map((item) => (
                <div key={item.id || item.foodId} className="pt-2 flex items-start justify-between text-xs">
                  <div className="flex-1 pr-2">
                    <div className="flex items-baseline gap-1.5">
                      <span className="font-bold text-ink tabular-nums">{item.quantity}x</span>
                      <span className="font-medium text-ink">{item.food?.name || t.menu.uncategorized}</span>
                    </div>
                    {item.notes && (
                      <p className="text-[11px] text-brand-600 italic mt-0.5">
                        &ldquo;{item.notes}&rdquo;
                      </p>
                    )}
                    <span className="text-[11px] text-ink-muted tabular-nums">
                      @ {formatCurrency(item.unitPrice)} {t.orders.priceEach}
                    </span>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <span className="font-bold text-ink tabular-nums">
                      {formatCurrency(item.unitPrice * item.quantity)}
                    </span>
                    <button
                      type="button"
                      disabled={isLoading || order.items.length <= 1}
                      onClick={() => handleRemoveItem(item.foodId)}
                      title={order.items.length <= 1 ? t.orders.cannotRemoveLastItem : t.orders.removeItem}
                      className="text-ink-muted hover:text-rose-500 disabled:opacity-30 transition"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Settlement CTA */}
        <div className="p-5 border-t border-subtle bg-surface-muted/50 space-y-3">
          <div className="space-y-1.5 text-xs text-ink-muted">
            <div className="flex justify-between">
              <span>{t.orders.subtotal}</span>
              <span className="font-semibold text-ink tabular-nums">{formatCurrency(order.totalAmount)}</span>
            </div>
            <div className="flex justify-between">
              <span>{t.orders.taxIncluded}</span>
              <span className="font-semibold text-ink tabular-nums">{formatCurrency(0)}</span>
            </div>
            <div className="flex justify-between text-base font-extrabold text-ink pt-1 border-t border-subtle">
              <span>{t.orders.totalBill}</span>
              <span className="tabular-nums">{formatCurrency(order.totalAmount)}</span>
            </div>
          </div>

          <div className="pt-2">
            <Button
              type="button"
              variant="success"
              size="lg"
              className="w-full"
              isLoading={isLoading}
              leftIcon={<CheckCircle className="w-4 h-4" />}
              onClick={handleSettle}
            >
              {t.orders.closeAndSettleBill}
            </Button>
            <p className="text-[11px] text-ink-muted text-center mt-1.5">
              {t.orders.completesOrderNote}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderSummaryDrawer;
