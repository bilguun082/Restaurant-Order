"use client";

import React from "react";
import { Category } from "@/types";
import { Search } from "lucide-react";
import { Input } from "@/components/common/Input";
import { Select } from "@/components/common/Select";

export interface FoodFilterBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  categories: Category[];
  selectedCategory: string;
  onCategoryChange: (categoryId: string) => void;
  availabilityFilter: string;
  onAvailabilityChange: (status: string) => void;
  totalCount: number;
}

export const FoodFilterBar: React.FC<FoodFilterBarProps> = ({
  searchQuery,
  onSearchChange,
  categories,
  selectedCategory,
  onCategoryChange,
  availabilityFilter,
  onAvailabilityChange,
  totalCount,
}) => {
  const categoryOptions = [
    { value: "all", label: `All Categories (${totalCount})` },
    ...categories.map((c) => ({ value: c.id, label: c.name })),
  ];

  const availabilityOptions = [
    { value: "all", label: "All Statuses" },
    { value: "available", label: "Available Only" },
    { value: "unavailable", label: "Sold Out Only" },
  ];

  return (
    <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
      {/* Search Input */}
      <div className="flex-1 max-w-md">
        <Input
          placeholder="Search dishes or categories..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          leftElement={<Search className="w-4 h-4" />}
        />
      </div>

      {/* Category and Availability Filters */}
      <div className="flex items-center gap-3">
        <div className="w-48">
          <Select
            value={selectedCategory}
            options={categoryOptions}
            onChange={(e) => onCategoryChange(e.target.value)}
          />
        </div>

        <div className="w-40">
          <Select
            value={availabilityFilter}
            options={availabilityOptions}
            onChange={(e) => onAvailabilityChange(e.target.value)}
          />
        </div>
      </div>
    </div>
  );
};

export default FoodFilterBar;
