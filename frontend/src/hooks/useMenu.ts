"use client";

import { useState, useEffect, useMemo, useCallback } from "react";
import { Food, Category } from "@/types";
import { apiService } from "@/services/api";

/**
 * Custom hook managing the food catalog, categories, and filtering logic.
 * Encapsulates search and filter transformations away from template rendering.
 */
export function useMenu() {
  const [foods, setFoods] = useState<Food[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [availabilityFilter, setAvailabilityFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);

  const fetchMenuData = useCallback(async () => {
    try {
      setIsLoading(true);
      const [foodsData, catsData] = await Promise.all([
        apiService.getFoods(),
        apiService.getCategories(),
      ]);
      setFoods(foodsData);
      setCategories(catsData);
      setErrorMessage(null);
    } catch (err: any) {
      setErrorMessage(err.message || "Failed to load menu data");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMenuData();
  }, [fetchMenuData]);

  // Fast inline availability toggle
  const handleToggleAvailability = async (food: Food) => {
    try {
      const nextAvailability = !food.isAvailable;
      await apiService.updateFood(food.id, { isAvailable: nextAvailability });
      // Optimistic update
      setFoods((prev) =>
        prev.map((f) => (f.id === food.id ? { ...f, isAvailable: nextAvailability } : f))
      );
    } catch (err: any) {
      setErrorMessage(err.message || "Failed to toggle food availability");
      fetchMenuData();
    }
  };

  // Delete food item (or soft-delete if it has order history)
  const handleDeleteFood = async (food: Food) => {
    try {
      const res = await apiService.deleteFood(food.id);
      setFeedbackMessage(res.message);
      setTimeout(() => setFeedbackMessage(null), 4000);
      fetchMenuData();
    } catch (err: any) {
      setErrorMessage(err.message || "Failed to delete food");
    }
  };

  // Memoized filter transformation (avoids re-filtering on unrelated renders)
  const filteredFoods = useMemo(() => {
    return foods.filter((food) => {
      // 1. Text search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesName = food.name.toLowerCase().includes(q);
        const matchesCategory = food.category?.name.toLowerCase().includes(q);
        if (!matchesName && !matchesCategory) return false;
      }

      // 2. Category filter
      if (selectedCategory !== "all" && food.categoryId !== selectedCategory) {
        return false;
      }

      // 3. Availability filter
      if (availabilityFilter === "available" && !food.isAvailable) return false;
      if (availabilityFilter === "unavailable" && food.isAvailable) return false;

      return true;
    });
  }, [foods, searchQuery, selectedCategory, availabilityFilter]);

  return {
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
  };
}
