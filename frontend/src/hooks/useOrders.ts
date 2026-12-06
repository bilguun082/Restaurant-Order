"use client";

import { useState, useEffect, useMemo, useCallback } from "react";
import { Order, OrderStatus } from "@/types";
import { apiService } from "@/services/api";

/**
 * Custom hook for order history, status filtering, and bill settlement.
 */
export function useOrders(initialStatus: string = "all") {
  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedStatus, setSelectedStatus] = useState<string>(initialStatus);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const fetchOrders = useCallback(async () => {
    try {
      setIsLoading(true);
      const statusParam = selectedStatus === "all" ? undefined : (selectedStatus as OrderStatus);
      const data = await apiService.getOrders({ status: statusParam });
      setOrders(data);
      setErrorMessage(null);
    } catch (err: any) {
      setErrorMessage(err.message || "Failed to load orders");
    } finally {
      setIsLoading(false);
    }
  }, [selectedStatus]);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  // Settle bill and finalize order
  const handleCloseOrder = async (orderId: string) => {
    try {
      await apiService.closeOrder(orderId);
      fetchOrders();
    } catch (err: any) {
      setErrorMessage(err.message || "Failed to settle bill");
      throw err;
    }
  };

  // Filtered orders memoization
  const filteredOrders = useMemo(() => {
    if (!searchQuery.trim()) return orders;
    const q = searchQuery.toLowerCase();
    return orders.filter((order) => {
      const matchGuest = order.guest?.name.toLowerCase().includes(q);
      const matchTable = String(order.table?.tableNumber).includes(q);
      const matchId = order.id.toLowerCase().includes(q);
      return matchGuest || matchTable || matchId;
    });
  }, [orders, searchQuery]);

  return {
    orders,
    filteredOrders,
    selectedStatus,
    searchQuery,
    isLoading,
    errorMessage,
    setSelectedStatus,
    setSearchQuery,
    fetchOrders,
    handleCloseOrder,
  };
}
