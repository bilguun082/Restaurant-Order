"use client";

import { useState, useEffect, useCallback } from "react";
import { Table, TableStatus } from "@/types";
import { apiService } from "@/services/api";

/**
 * Custom hook to manage table state, active orders, and status transitions.
 * Extracts fetching, state updates, and error handling out of the page component.
 */
export function useTables(pollingIntervalMs: number = 10000) {
  const [tables, setTables] = useState<Table[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const fetchTables = useCallback(async () => {
    try {
      setIsLoading(true);
      const data = await apiService.getTables();
      setTables(data);
      setErrorMessage(null);
    } catch (err: any) {
      setErrorMessage(err.message || "Failed to load tables");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTables();
    const interval = setInterval(fetchTables, pollingIntervalMs);
    return () => clearInterval(interval);
  }, [fetchTables, pollingIntervalMs]);

  // Toggle table between available and reserved
  const handleToggleStatus = async (table: Table) => {
    const nextStatus: TableStatus =
      table.status === "available" ? "reserved" : "available";

    try {
      await apiService.updateTableStatus(table.id, nextStatus);
      // Optimistic local update before full refresh
      setTables((prev) =>
        prev.map((t) => (t.id === table.id ? { ...t, status: nextStatus } : t))
      );
    } catch (err: any) {
      setErrorMessage(err.message || "Failed to update table status");
      fetchTables();
    }
  };

  // Derived KPI metrics
  const totalTables = tables.length;
  const occupiedCount = tables.filter((t) => t.status === "occupied").length;
  const availableCount = tables.filter((t) => t.status === "available").length;
  const reservedCount = tables.filter((t) => t.status === "reserved").length;

  const totalActiveRevenue = tables.reduce((sum, t) => {
    if (t.orders && t.orders.length > 0) {
      return sum + t.orders.reduce((orderSum, o) => orderSum + o.totalAmount, 0);
    }
    return sum;
  }, 0);

  return {
    tables,
    isLoading,
    errorMessage,
    totalTables,
    occupiedCount,
    availableCount,
    reservedCount,
    totalActiveRevenue,
    fetchTables,
    handleToggleStatus,
  };
}
