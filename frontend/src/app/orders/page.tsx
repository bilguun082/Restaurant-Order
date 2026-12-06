"use client";

import { useState } from "react";
import { Order } from "@/types";
import { Search, RefreshCw, AlertCircle } from "lucide-react";
import { useOrders } from "@/hooks/useOrders";
import { Button } from "@/components/common/Button";
import { Input } from "@/components/common/Input";
import { OrderHistoryTable } from "@/components/features/orders/OrderHistoryTable";
import { OrderReceiptModal } from "@/components/features/orders/OrderReceiptModal";

/**
 * Order History Container Component.
 * Encapsulates status filtering, search queries, and receipt modal viewer.
 */
export default function OrdersPage() {
  const {
    filteredOrders,
    selectedStatus,
    searchQuery,
    isLoading,
    errorMessage,
    setSelectedStatus,
    setSearchQuery,
    fetchOrders,
  } = useOrders("all");

  const [selectedReceiptOrder, setSelectedReceiptOrder] = useState<Order | null>(null);

  const statusTabs = [
    { label: "All Orders", value: "all" },
    { label: "Open", value: "open" },
    { label: "In Progress", value: "in_progress" },
    { label: "Completed", value: "completed" },
    { label: "Cancelled", value: "cancelled" },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-ink">
            Order History & Bills
          </h1>
          <p className="text-sm text-ink-muted">
            Comprehensive history of all dine-in bills, receipts, and order states
          </p>
        </div>

        <Button
          variant="outline"
          size="sm"
          isLoading={isLoading}
          leftIcon={<RefreshCw className="w-3.5 h-3.5" />}
          onClick={() => fetchOrders()}
        >
          Refresh Orders
        </Button>
      </div>

      {errorMessage && (
        <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 rounded-xl text-xs flex items-center gap-2 font-medium">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Search and Status Tabs Toolbar */}
      <div className="bg-surface p-4 rounded-2xl border border-subtle shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex-1 max-w-md">
          <Input
            placeholder="Search by Guest, Table number, or Order ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            leftElement={<Search className="w-4 h-4" />}
          />
        </div>

        {/* Status Tab Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
          {statusTabs.map((tab) => (
            <button
              key={tab.value}
              type="button"
              onClick={() => setSelectedStatus(tab.value)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
                selectedStatus === tab.value
                  ? "bg-brand-600 text-white shadow-sm"
                  : "bg-surface-muted text-ink-muted hover:text-ink"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Presentational Order History Table */}
      <OrderHistoryTable
        orders={filteredOrders}
        onViewReceipt={(order) => setSelectedReceiptOrder(order)}
      />

      {/* Itemized Bill Receipt Dialog */}
      <OrderReceiptModal
        isOpen={Boolean(selectedReceiptOrder)}
        onClose={() => setSelectedReceiptOrder(null)}
        order={selectedReceiptOrder}
      />
    </div>
  );
}
