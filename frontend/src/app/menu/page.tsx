"use client";

import { useState } from "react";
import { Food } from "@/types";
import { AlertCircle } from "lucide-react";
import { useMenu } from "@/hooks/useMenu";
import { MenuHeaderTabs } from "@/components/features/menu/MenuHeaderTabs";
import { MenuEditorialGrid } from "@/components/features/menu/MenuEditorialGrid";
import { FoodTable } from "@/components/features/menu/FoodTable";
import { FoodFormModal, FoodFormData } from "@/components/features/menu/FoodFormModal";
import { apiService } from "@/services/api";

/**
 * Menu Management Container Component.
 * Manages dish CRUD dialogs and hooks data down to presentational components.
 */
export default function MenuManagementPage() {
  const {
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

  const [viewMode, setViewMode] = useState<"editorial" | "table">("editorial");
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [editingFood, setEditingFood] = useState<Food | null>(null);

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
    <div className="space-y-8">
      {/* Editorial Header, Category Tabs, & Pill Filters */}
      <MenuHeaderTabs
        categories={categories}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        availabilityFilter={availabilityFilter}
        onAvailabilityChange={setAvailabilityFilter}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        isLoading={isLoading}
        onRefresh={fetchMenuData}
        onAddFood={handleOpenCreateModal}
      />

      {/* Feedback Alert for Soft-Delete or Success */}
      {feedbackMessage && (
        <div className="p-3 bg-brand-50 border border-brand-200 text-brand-700 rounded-xl text-xs flex items-center gap-2 animate-in fade-in font-medium">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{feedbackMessage}</span>
        </div>
      )}

      {errorMessage && (
        <div className="p-3 bg-rose-500/10 border border-rose-500/25 text-rose-600 rounded-xl text-xs flex items-center gap-2 font-medium">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Primary Editorial Menu Grid or Compact Table View */}
      {viewMode === "editorial" ? (
        <MenuEditorialGrid
          foods={filteredFoods}
          onToggleAvailability={handleToggleAvailability}
          onEditFood={handleOpenEditModal}
          onDeleteFood={handleConfirmDelete}
        />
      ) : (
        <FoodTable
          foods={filteredFoods}
          onToggleAvailability={handleToggleAvailability}
          onEditFood={handleOpenEditModal}
          onDeleteFood={handleConfirmDelete}
        />
      )}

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
