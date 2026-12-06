"use client";

import React, { useState } from "react";
import { Order, Table, Food } from "@/types";
import { X, CheckCircle, Plus, Trash2, AlertCircle } from "lucide-react";
import { Badge } from "@/components/common/Badge";
import { Button } from "@/components/common/Button";
import { formatCurrency, formatTimeOnly } from "@/utils/formatters";
import { apiService } from "@/services/api";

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
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isAddingItem, setIsAddingItem] = useState<boolean>(false);
  const [selectedFoodId, setSelectedFoodId] = useState<string>("");
  const [quantity, setQuantity] = useState<number>(1);
  const [itemNotes, setItemNotes] = useState<string>("");

  if (!isOpen || !table || !order) return null;

  // Why: Settle Bill finalizes the total amount and frees the table to 'available'
  const handleSettle = async () => {
    if (!confirm(`Settle bill for Table ${table.tableNumber} and mark table as Available?`)) {
      return;
    }

    setIsLoading(true);
    setErrorMessage(null);
    try {
      await onSettleBill(order.id);
      onClose();
    } catch (err: any) {
      setErrorMessage(err.message || "Failed to settle bill");
    } finally {
      setIsLoading(false);
    }
  };

  // Add an item to the existing active order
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
      setErrorMessage(err.message || "Failed to update order items");
    } finally {
      setIsLoading(false);
    }
  };

  // Remove an item from the order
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
        throw new Error("Orders must contain at least one item. To cancel, please use cancellation.");
      }

      await apiService.updateOrder(order.id, { items: newItems });
      onOrderUpdated();
    } catch (err: any) {
      setErrorMessage(err.message || "Failed to remove item");
    } finally {
      setIsLoading(false);
    }
  };

  const availableFoods = foods.filter((f) => f.isAvailable);

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/40 backdrop-blur-sm animate-in fade-in">
      <div className="bg-white w-full max-w-md h-full shadow-2xl border-l border-slate-200 flex flex-col justify-between overflow-hidden animate-in slide-in-from-right duration-200">
        {/* Header */}
        <div className="p-5 border-b border-slate-200 bg-slate-50/70 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold text-slate-900">
                Table {table.tableNumber} Order Summary
              </h2>
              <Badge variant="warning">
                {order.status}
              </Badge>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Guest: <span className="font-semibold text-slate-700">{order.guest?.name || "Walk-in Guest"}</span>
              {order.guest?.phone ? ` • ${order.guest.phone}` : ""}
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close summary drawer"
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-5 flex-1 overflow-y-auto space-y-4">
          {errorMessage && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 gap-2 text-xs bg-slate-50 p-3 rounded-xl border border-slate-200/60">
            <div>
              <span className="text-slate-400 block">Opened At:</span>
              <span className="font-medium text-slate-700">
                {formatTimeOnly(order.createdAt)}
              </span>
            </div>
            <div>
              <span className="text-slate-400 block">Table Capacity:</span>
              <span className="font-medium text-slate-700">{table.capacity} Guests</span>
            </div>
          </div>

          {/* Itemized Order Line Items */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                Current Bill Items
              </h3>
              <button
                type="button"
                onClick={() => setIsAddingItem(!isAddingItem)}
                className="text-xs font-semibold text-amber-600 hover:text-amber-700 flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" />
                {isAddingItem ? "Cancel Add" : "Add Items"}
              </button>
            </div>

            {/* Quick Add Form */}
            {isAddingItem && (
              <form
                onSubmit={handleAddItem}
                className="p-3 mb-3 bg-amber-50/50 border border-amber-200 rounded-xl space-y-2.5 text-xs animate-in fade-in"
              >
                <span className="font-bold text-amber-800 block">Add Item to Order:</span>
                <select
                  value={selectedFoodId}
                  onChange={(e) => setSelectedFoodId(e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-medium"
                  required
                >
                  <option value="">-- Choose Food --</option>
                  {availableFoods.map((f) => (
                    <option key={f.id} value={f.id}>
                      {f.name} ({formatCurrency(f.price)})
                    </option>
                  ))}
                </select>

                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    <span className="text-slate-500">Qty:</span>
                    <input
                      type="number"
                      min="1"
                      max="20"
                      value={quantity}
                      onChange={(e) => setQuantity(Number(e.target.value))}
                      className="w-14 px-2 py-1 rounded border border-slate-300 text-xs font-bold"
                    />
                  </div>
                  <input
                    type="text"
                    placeholder="Notes (optional)"
                    value={itemNotes}
                    onChange={(e) => setItemNotes(e.target.value)}
                    className="flex-1 px-2 py-1 rounded border border-slate-300 text-xs"
                  />
                  <button
                    type="submit"
                    disabled={isLoading || !selectedFoodId}
                    className="px-3 py-1 bg-amber-600 hover:bg-amber-700 text-white rounded font-medium disabled:opacity-50"
                  >
                    Add
                  </button>
                </div>
              </form>
            )}

            {/* Items List */}
            <div className="space-y-2 divide-y divide-slate-100">
              {order.items.map((item) => (
                <div key={item.id || item.foodId} className="pt-2 flex items-start justify-between text-xs">
                  <div className="flex-1 pr-2">
                    <div className="flex items-baseline gap-1.5">
                      <span className="font-bold text-slate-800">{item.quantity}x</span>
                      <span className="font-medium text-slate-800">{item.food?.name || "Dish"}</span>
                    </div>
                    {item.notes && (
                      <p className="text-[11px] text-amber-700/90 italic mt-0.5">
                        &ldquo;{item.notes}&rdquo;
                      </p>
                    )}
                    <span className="text-[11px] text-slate-400">
                      @ {formatCurrency(item.unitPrice)} each
                    </span>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <span className="font-bold text-slate-900">
                      {formatCurrency(item.unitPrice * item.quantity)}
                    </span>
                    <button
                      type="button"
                      disabled={isLoading || order.items.length <= 1}
                      onClick={() => handleRemoveItem(item.foodId)}
                      title={order.items.length <= 1 ? "Cannot remove last item" : "Remove item"}
                      className="text-slate-300 hover:text-rose-600 disabled:opacity-30 transition"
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
        <div className="p-5 border-t border-slate-200 bg-slate-50 space-y-3">
          <div className="space-y-1.5 text-xs text-slate-600">
            <div className="flex justify-between">
              <span>Subtotal:</span>
              <span className="font-semibold text-slate-800">{formatCurrency(order.totalAmount)}</span>
            </div>
            <div className="flex justify-between">
              <span>Taxes & Service (Included):</span>
              <span className="font-semibold text-slate-800">{formatCurrency(0)}</span>
            </div>
            <div className="flex justify-between text-base font-extrabold text-slate-900 pt-1 border-t border-slate-200">
              <span>Total Bill:</span>
              <span>{formatCurrency(order.totalAmount)}</span>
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
              Close & Settle Bill
            </Button>
            <p className="text-[11px] text-slate-400 text-center mt-1.5">
              Completes order & frees Table {table.tableNumber} as Available
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderSummaryDrawer;
