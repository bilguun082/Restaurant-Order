"use client";

import React, { useState, useEffect } from "react";
import { Food, Category } from "@/types";
import { Modal } from "@/components/common/Modal";
import { Input } from "@/components/common/Input";
import { Select } from "@/components/common/Select";
import { Button } from "@/components/common/Button";

export interface FoodFormData {
  name: string;
  price: number;
  categoryId: string;
  isAvailable: boolean;
}

export interface FoodFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: FoodFormData) => Promise<void>;
  food?: Food | null;
  categories: Category[];
}

export const FoodFormModal: React.FC<FoodFormModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  food,
  categories,
}) => {
  const [name, setName] = useState<string>("");
  const [price, setPrice] = useState<string>("");
  const [categoryId, setCategoryId] = useState<string>("");
  const [isAvailable, setIsAvailable] = useState<boolean>(true);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Sync state with incoming food prop or reset
  useEffect(() => {
    if (food) {
      setName(food.name);
      setPrice(String(food.price));
      setCategoryId(food.categoryId);
      setIsAvailable(food.isAvailable);
    } else {
      setName("");
      setPrice("");
      setCategoryId(categories.length > 0 ? categories[0].id : "");
      setIsAvailable(true);
    }
    setErrorMessage(null);
  }, [food, categories, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setErrorMessage("Please enter a valid dish name.");
      return;
    }

    const parsedPrice = parseFloat(price);
    if (isNaN(parsedPrice) || parsedPrice <= 0) {
      setErrorMessage("Please enter a valid price greater than $0.00.");
      return;
    }

    if (!categoryId) {
      setErrorMessage("Please select a category.");
      return;
    }

    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      await onSubmit({
        name: name.trim(),
        price: parsedPrice,
        categoryId,
        isAvailable,
      });
      onClose();
    } catch (err: any) {
      setErrorMessage(err.message || "Failed to save food item");
    } finally {
      setIsSubmitting(false);
    }
  };

  const categoryOptions = categories.map((c) => ({
    value: c.id,
    label: c.name,
  }));

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={food ? "Edit Menu Item" : "Add New Food Item"}
      description="Configure dish name, price, category, and availability status."
      maxWidth="md"
    >
      <form onSubmit={handleSubmit} className="p-6 space-y-4">
        {errorMessage && (
          <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-rose-700 text-xs font-medium">
            {errorMessage}
          </div>
        )}

        <Input
          label="Food Item Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Margherita Pizza"
          required
        />

        <div className="grid grid-cols-2 gap-4">
          <Input
            label="Price ($)"
            type="number"
            step="0.25"
            min="0.25"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="14.50"
            required
          />

          <Select
            label="Category"
            value={categoryId}
            options={categoryOptions}
            onChange={(e) => setCategoryId(e.target.value)}
            required
          />
        </div>

        <div className="pt-2">
          <label className="flex items-center gap-3 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={isAvailable}
              onChange={(e) => setIsAvailable(e.target.checked)}
              className="w-4 h-4 rounded border-slate-300 text-amber-600 focus:ring-amber-500 cursor-pointer"
            />
            <span className="text-sm font-medium text-slate-700">
              Item is available for ordering
            </span>
          </label>
        </div>

        <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>

          <Button type="submit" variant="primary" isLoading={isSubmitting}>
            {food ? "Save Changes" : "Create Item"}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default FoodFormModal;
