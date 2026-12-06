"use client";

import { useState } from "react";
import { Food } from "@/types";
import { Plus, RefreshCw, AlertCircle } from "lucide-react";
import { useMenu } from "@/hooks/useMenu";
import { Button } from "@/components/common/Button";
import { FoodFilterBar } from "@/components/features/menu/FoodFilterBar";
import { FoodTable } from "@/components/features/menu/FoodTable";
import { FoodFormModal, FoodFormData } from "@/components/features/menu/FoodFormModal";
import { apiService } from "@/services/api";

/**
 * Menu Management Container Component.
 * Manages dish CRUD dialogs and hooks data down to presentational components.
 */
export default function MenuManagementPage() {
  const {
    foods,
    filteredFoods,
    categories,
    selectedCategory,
    availabilityFilter,
    searchQuery,
    isLoading,
    errorMessage,
    feedbackMessage,
    setSelectedCategory,
    setAvailabilityFilter,
    setSearchQuery,
    fetchMenuData,
    handleToggleAvailability,
    handleDeleteFood,
  } = useMenu();

  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [editingFood, setEditingFood] = useState<Food | null>(null);

  // Submit handler for food creation or modification
  const handleSaveFood = async (data: FoodFormData) => {
    if (editingFood) {
      await apiService.updateFood(editingFood.id, data);
    } else {
      await apiService.createFood(data);
    }
    await fetchMenuData();
  };

  const handleOpenCreateModal = () => {
    setEditingFood(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (food: Food) => {
    setEditingFood(food);
    setIsModalOpen(true);
  };

  const handleConfirmDelete = (food: Food) => {
    if (
      confirm(
        `Are you sure you want to delete "${food.name}"? If it has order history, it will be safely soft-deleted.`
      )
    ) {
      handleDeleteFood(food);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Menu Management
          </h1>
          <p className="text-sm text-slate-500">
            Manage food catalog, prices, categories, and real-time item availability
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="sm"
            isLoading={isLoading}
            leftIcon={<RefreshCw className="w-3.5 h-3.5" />}
            onClick={() => fetchMenuData()}
          >
            Refresh
          </Button>

          <Button
            variant="primary"
            size="md"
            leftIcon={<Plus className="w-4 h-4" />}
            onClick={handleOpenCreateModal}
          >
            Add New Food
          </Button>
        </div>
      </div>

      {/* Feedback Alert for Soft-Delete or Success */}
      {feedbackMessage && (
        <div className="p-3 bg-amber-50 border border-amber-200 text-amber-800 rounded-xl text-xs flex items-center gap-2 animate-in fade-in font-medium">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{feedbackMessage}</span>
        </div>
      )}

      {errorMessage && (
        <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 rounded-xl text-xs flex items-center gap-2 font-medium">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Filter and Search Bar */}
      <FoodFilterBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        categories={categories}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        availabilityFilter={availabilityFilter}
        onAvailabilityChange={setAvailabilityFilter}
        totalCount={foods.length}
      />

      {/* Presentational Food Items Table */}
      <FoodTable
        foods={filteredFoods}
        onToggleAvailability={handleToggleAvailability}
        onEditFood={handleOpenEditModal}
        onDeleteFood={handleConfirmDelete}
      />

      {/* Add / Edit Food Modal */}
      <FoodFormModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingFood(null);
        }}
        onSubmit={handleSaveFood}
        food={editingFood}
        categories={categories}
      />
    </div>
  );
}
