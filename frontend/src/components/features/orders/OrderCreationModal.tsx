"use client";

import React, { useState, useEffect } from "react";
import { Table, Food, Category } from "@/types";
import { Plus, Minus, Trash2, ShoppingBag, CheckCircle } from "lucide-react";
import { Modal } from "@/components/common/Modal";
import { Input } from "@/components/common/Input";
import { Select } from "@/components/common/Select";
import { Button } from "@/components/common/Button";
import { formatCurrency } from "@/utils/formatters";
import { calculateOrderTotal, calculateTotalItemsCount } from "@/utils/calculations";
import { useLanguage } from "@/hooks/useLanguage";

export interface SelectedOrderItem {
  foodId: string;
  food: Food;
  quantity: number;
  notes: string;
}

export interface OrderCreationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSaveOrder: (data: {
    tableId: string;
    guestName: string;
    guestPhone?: string;
    items: Array<{ foodId: string; quantity: number; notes?: string }>;
    settleImmediately?: boolean;
  }) => Promise<void>;
  initialTable?: Table | null;
  tables: Table[];
  foods: Food[];
  categories: Category[];
}

export const OrderCreationModal: React.FC<OrderCreationModalProps> = ({
  isOpen,
  onClose,
  onSaveOrder,
  initialTable,
  tables,
  foods,
  categories,
}) => {
  const { t } = useLanguage();
  const [selectedTableId, setSelectedTableId] = useState<string>("");
  const [guestName, setGuestName] = useState<string>("");
  const [guestPhone, setGuestPhone] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [orderItems, setOrderItems] = useState<SelectedOrderItem[]>([]);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (initialTable) {
      setSelectedTableId(initialTable.id);
    } else if (tables.length > 0) {
      setSelectedTableId(tables[0].id);
    }
    setGuestName(t.dashboard.walkInGuest);
    setGuestPhone("");
    setOrderItems([]);
    setErrorMessage(null);
  }, [initialTable, tables, isOpen, t]);

  const handleAddFoodItem = (food: Food) => {
    setOrderItems((prev) => {
      const existingIdx = prev.findIndex((item) => item.foodId === food.id);
      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx] = {
          ...updated[existingIdx],
          quantity: updated[existingIdx].quantity + 1,
        };
        return updated;
      }
      return [
        ...prev,
        {
          foodId: food.id,
          food,
          quantity: 1,
          notes: "",
        },
      ];
    });
  };

  const handleUpdateQuantity = (index: number, delta: number) => {
    setOrderItems((prev) => {
      const updated = [...prev];
      const newQty = updated[index].quantity + delta;
      if (newQty <= 0) {
        return updated.filter((_, i) => i !== index);
      }
      updated[index] = { ...updated[index], quantity: newQty };
      return updated;
    });
  };

  const handleUpdateNotes = (index: number, notes: string) => {
    setOrderItems((prev) => {
      const updated = [...prev];
      updated[index] = { ...updated[index], notes };
      return updated;
    });
  };

  const handleRemoveItem = (index: number) => {
    setOrderItems((prev) => prev.filter((_, i) => i !== index));
  };

  const runningTotal = calculateOrderTotal(orderItems);
  const totalItemCount = calculateTotalItemsCount(orderItems);

  const handleSubmit = async (settleImmediately: boolean = false) => {
    if (!selectedTableId) {
      setErrorMessage(t.orders.selectTableRequired);
      return;
    }
    if (orderItems.length === 0) {
      setErrorMessage(t.orders.selectItemsRequired);
      return;
    }

    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      await onSaveOrder({
        tableId: selectedTableId,
        guestName: guestName.trim() || t.dashboard.walkInGuest,
        guestPhone: guestPhone.trim() || undefined,
        items: orderItems.map((item) => ({
          foodId: item.foodId,
          quantity: item.quantity,
          notes: item.notes.trim() || undefined,
        })),
        settleImmediately,
      });
      onClose();
    } catch (err: any) {
      setErrorMessage(err.message || t.orders.genericError);
    } finally {
      setIsSubmitting(false);
    }
  };

  const filteredFoods = foods.filter((f) => {
    if (!f.isAvailable) return false;
    if (selectedCategory === "all") return true;
    return f.categoryId === selectedCategory;
  });

  const tableOptions = tables.map((table) => ({
    value: table.id,
    label: `${t.dashboard.tableLabel} ${table.tableNumber} (${table.capacity}p - ${table.status})`,
  }));

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={t.orders.createNewOrder}
      description={t.orders.createOrderDesc}
      maxWidth="4xl"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 flex-1 overflow-hidden">
        {/* Left: Food Picker Catalog */}
        <div className="lg:col-span-7 p-5 border-b lg:border-b-0 lg:border-r border-subtle flex flex-col overflow-hidden bg-surface-muted/40">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-3 mb-2">
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
                selectedCategory === "all"
                  ? "bg-brand-600 text-white shadow-sm"
                  : "bg-surface text-ink-muted hover:bg-surface-muted border border-subtle"
              }`}
            >
              {t.menu.allItems}
            </button>
            {categories.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setSelectedCategory(c.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
                  selectedCategory === c.id
                    ? "bg-brand-600 text-white shadow-sm"
                    : "bg-surface text-ink-muted hover:bg-surface-muted border border-subtle"
                }`}
              >
                {c.name}
              </button>
            ))}
          </div>

          <div className="flex-1 overflow-y-auto pr-1 space-y-2 max-h-[360px] lg:max-h-[440px]">
            {filteredFoods.length === 0 ? (
              <div className="text-center py-12 text-ink-muted text-sm">
                {t.orders.noAvailableItems}
              </div>
            ) : (
              filteredFoods.map((food) => (
                <div
                  key={food.id}
                  onClick={() => handleAddFoodItem(food)}
                  className="flex items-center justify-between p-3 bg-surface rounded-xl border border-subtle hover:border-brand-500/70 hover:shadow-sm transition cursor-pointer group"
                >
                  <div>
                    <h4 className="text-sm font-semibold text-ink group-hover:text-brand-600 transition-colors">
                      {food.name}
                    </h4>
                    <span className="text-xs text-ink-muted font-medium">
                      {food.category?.name || t.menu.uncategorized}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-bold text-ink tabular-nums">
                      {formatCurrency(food.price)}
                    </span>
                    <button
                      type="button"
                      className="w-7 h-7 rounded-lg bg-brand-50 text-brand-700 flex items-center justify-center font-bold text-sm group-hover:bg-brand-600 group-hover:text-white transition"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Right: Selected Items & Live Running Total */}
        <div className="lg:col-span-5 p-5 flex flex-col justify-between overflow-hidden bg-surface">
          <div className="space-y-4 flex-1 overflow-y-auto pr-1">
            {errorMessage && (
              <div className="p-3 bg-rose-500/10 border border-rose-500/25 rounded-xl text-rose-600 text-xs font-medium">
                {errorMessage}
              </div>
            )}

            <div className="grid grid-cols-2 gap-3">
              <Select
                label={t.orders.diningTable}
                value={selectedTableId}
                options={tableOptions}
                onChange={(e) => setSelectedTableId(e.target.value)}
              />

              <Input
                label={t.orders.guestName}
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder={t.dashboard.walkInGuest}
              />
            </div>

            <div className="border-t border-subtle pt-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-ink">
                  {t.orders.orderItems} ({totalItemCount})
                </span>
                {orderItems.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setOrderItems([])}
                    className="text-xs text-rose-500 hover:text-rose-600 font-medium"
                  >
                    {t.orders.clearAll}
                  </button>
                )}
              </div>

              {orderItems.length === 0 ? (
                <div className="text-center py-10 border border-dashed border-subtle rounded-xl bg-surface-muted/40">
                  <p className="text-xs text-ink-muted font-medium">
                    {t.orders.noItemsSelected}
                  </p>
                </div>
              ) : (
                <div className="space-y-2.5 max-h-[200px] overflow-y-auto pr-1">
                  {orderItems.map((item, idx) => (
                    <div
                      key={item.foodId}
                      className="p-2.5 rounded-xl border border-subtle bg-surface-muted/40 text-xs space-y-1.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-ink line-clamp-1">
                          {item.food.name}
                        </span>
                        <span className="font-bold text-ink ml-2 tabular-nums">
                          {formatCurrency(item.food.price * item.quantity)}
                        </span>
                      </div>

                      <div className="flex items-center justify-between pt-1">
                        <div className="flex items-center gap-2 bg-surface rounded-lg border border-subtle px-1.5 py-0.5">
                          <button
                            type="button"
                            onClick={() => handleUpdateQuantity(idx, -1)}
                            className="text-ink-muted hover:text-ink p-0.5"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="font-bold w-4 text-center text-ink tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleUpdateQuantity(idx, 1)}
                            className="text-ink-muted hover:text-ink p-0.5"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="text-ink-muted text-[11px] tabular-nums">
                            @ {formatCurrency(item.food.price)}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleRemoveItem(idx)}
                            className="text-ink-muted hover:text-rose-500 p-1 transition"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      <input
                        type="text"
                        value={item.notes}
                        onChange={(e) => handleUpdateNotes(idx, e.target.value)}
                        placeholder={t.orders.specialNotesPlaceholder}
                        className="w-full px-2 py-1 text-ink bg-surface border border-subtle rounded text-[11px] focus:outline-none focus:border-brand-500 placeholder:text-ink-muted/60"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="pt-4 border-t border-subtle space-y-3 mt-2">
            <div className="flex items-baseline justify-between px-1">
              <span className="text-sm font-semibold text-ink-muted">{t.orders.totalAmount}</span>
              <span className="text-2xl font-extrabold text-ink tracking-tight tabular-nums">
                {formatCurrency(runningTotal)}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <Button
                type="button"
                variant="secondary"
                disabled={orderItems.length === 0}
                isLoading={isSubmitting}
                leftIcon={<ShoppingBag className="w-4 h-4" />}
                onClick={() => handleSubmit(false)}
              >
                {t.orders.saveOrder}
              </Button>

              <Button
                type="button"
                variant="success"
                disabled={orderItems.length === 0}
                isLoading={isSubmitting}
                leftIcon={<CheckCircle className="w-4 h-4" />}
                onClick={() => handleSubmit(true)}
              >
                {t.orders.closeAndSettleBill}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default OrderCreationModal;
