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
  const [selectedTableId, setSelectedTableId] = useState<string>("");
  const [guestName, setGuestName] = useState<string>("Walk-in Guest");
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
    setGuestName("Walk-in Guest");
    setGuestPhone("");
    setOrderItems([]);
    setErrorMessage(null);
  }, [initialTable, tables, isOpen]);

  // Append food or increment existing quantity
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

  // Why: Calculate total using helper function to keep template uncluttered
  const runningTotal = calculateOrderTotal(orderItems);
  const totalItemCount = calculateTotalItemsCount(orderItems);

  const handleSubmit = async (settleImmediately: boolean = false) => {
    if (!selectedTableId) {
      setErrorMessage("Please select a dining table.");
      return;
    }
    if (orderItems.length === 0) {
      setErrorMessage("Please select at least one item from the menu.");
      return;
    }

    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      await onSaveOrder({
        tableId: selectedTableId,
        guestName: guestName.trim() || "Walk-in Guest",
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
      setErrorMessage(err.message || "Failed to submit order");
    } finally {
      setIsSubmitting(false);
    }
  };

  const filteredFoods = foods.filter((f) => {
    if (!f.isAvailable) return false;
    if (selectedCategory === "all") return true;
    return f.categoryId === selectedCategory;
  });

  const tableOptions = tables.map((t) => ({
    value: t.id,
    label: `Table ${t.tableNumber} (${t.capacity}p - ${t.status})`,
  }));

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Create New Order"
      description="Select dishes, assign table & guest, and review live order total."
      maxWidth="4xl"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 flex-1 overflow-hidden">
        {/* Left: Food Picker Catalog */}
        <div className="lg:col-span-7 p-5 border-b lg:border-b-0 lg:border-r border-slate-200 flex flex-col overflow-hidden bg-slate-50/30">
          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-3 mb-2">
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
                selectedCategory === "all"
                  ? "bg-slate-900 text-white shadow-sm"
                  : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
              }`}
            >
              All Items
            </button>
            {categories.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setSelectedCategory(c.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
                  selectedCategory === c.id
                    ? "bg-slate-900 text-white shadow-sm"
                    : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
                }`}
              >
                {c.name}
              </button>
            ))}
          </div>

          {/* Dishes List */}
          <div className="flex-1 overflow-y-auto pr-1 space-y-2 max-h-[360px] lg:max-h-[440px]">
            {filteredFoods.length === 0 ? (
              <div className="text-center py-12 text-slate-400 text-sm">
                No available items in this category.
              </div>
            ) : (
              filteredFoods.map((food) => (
                <div
                  key={food.id}
                  onClick={() => handleAddFoodItem(food)}
                  className="flex items-center justify-between p-3 bg-white rounded-xl border border-slate-200/80 hover:border-amber-400/80 hover:shadow-sm transition cursor-pointer group"
                >
                  <div>
                    <h4 className="text-sm font-semibold text-slate-800 group-hover:text-amber-600 transition-colors">
                      {food.name}
                    </h4>
                    <span className="text-xs text-slate-400 font-medium">
                      {food.category?.name || "Dish"}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-bold text-slate-900">
                      {formatCurrency(food.price)}
                    </span>
                    <button
                      type="button"
                      className="w-7 h-7 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center font-bold text-sm group-hover:bg-amber-600 group-hover:text-white transition"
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
        <div className="lg:col-span-5 p-5 flex flex-col justify-between overflow-hidden bg-white">
          <div className="space-y-4 flex-1 overflow-y-auto pr-1">
            {errorMessage && (
              <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-rose-700 text-xs font-medium">
                {errorMessage}
              </div>
            )}

            {/* Table & Guest Form */}
            <div className="grid grid-cols-2 gap-3">
              <Select
                label="Dining Table"
                value={selectedTableId}
                options={tableOptions}
                onChange={(e) => setSelectedTableId(e.target.value)}
              />

              <Input
                label="Guest Name"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="Walk-in Guest"
              />
            </div>

            {/* Order Items List */}
            <div className="border-t border-slate-100 pt-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-700">
                  Order Items ({totalItemCount})
                </span>
                {orderItems.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setOrderItems([])}
                    className="text-xs text-rose-500 hover:text-rose-700 font-medium"
                  >
                    Clear All
                  </button>
                )}
              </div>

              {orderItems.length === 0 ? (
                <div className="text-center py-10 border border-dashed border-slate-200 rounded-xl bg-slate-50/50">
                  <p className="text-xs text-slate-400 font-medium">
                    No items selected yet. Click dishes on the left to add.
                  </p>
                </div>
              ) : (
                <div className="space-y-2.5 max-h-[200px] overflow-y-auto pr-1">
                  {orderItems.map((item, idx) => (
                    <div
                      key={item.foodId}
                      className="p-2.5 rounded-xl border border-slate-200 bg-slate-50/40 text-xs space-y-1.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-slate-800 line-clamp-1">
                          {item.food.name}
                        </span>
                        <span className="font-bold text-slate-900 ml-2">
                          {formatCurrency(item.food.price * item.quantity)}
                        </span>
                      </div>

                      <div className="flex items-center justify-between pt-1">
                        {/* Quantity Counter */}
                        <div className="flex items-center gap-2 bg-white rounded-lg border border-slate-200 px-1.5 py-0.5">
                          <button
                            type="button"
                            onClick={() => handleUpdateQuantity(idx, -1)}
                            className="text-slate-500 hover:text-slate-800 p-0.5"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="font-bold w-4 text-center text-slate-800">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleUpdateQuantity(idx, 1)}
                            className="text-slate-500 hover:text-slate-800 p-0.5"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        {/* Unit price snapshot and delete */}
                        <div className="flex items-center gap-2">
                          <span className="text-slate-400 text-[11px]">
                            @ {formatCurrency(item.food.price)}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleRemoveItem(idx)}
                            className="text-slate-400 hover:text-rose-600 p-1 transition"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      {/* Line Item Special Notes */}
                      <input
                        type="text"
                        value={item.notes}
                        onChange={(e) => handleUpdateNotes(idx, e.target.value)}
                        placeholder="Special instructions (e.g. No onions)"
                        className="w-full px-2 py-1 text-slate-600 bg-white border border-slate-200 rounded text-[11px] focus:outline-none focus:border-amber-400 placeholder:text-slate-300"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Bottom Running Total & Action CTAs */}
          <div className="pt-4 border-t border-slate-100 space-y-3 mt-2">
            <div className="flex items-baseline justify-between px-1">
              <span className="text-sm font-semibold text-slate-600">Total Amount:</span>
              <span className="text-2xl font-extrabold text-slate-900 tracking-tight">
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
                Save Order
              </Button>

              <Button
                type="button"
                variant="success"
                disabled={orderItems.length === 0}
                isLoading={isSubmitting}
                leftIcon={<CheckCircle className="w-4 h-4" />}
                onClick={() => handleSubmit(true)}
              >
                Close & Settle Bill
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default OrderCreationModal;
