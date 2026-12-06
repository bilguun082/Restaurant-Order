"use client";

import { useState } from "react";
import { Table, Order } from "@/types";
import { Users, Plus, RefreshCw, DollarSign, CheckCircle2, Clock } from "lucide-react";
import { useTables } from "@/hooks/useTables";
import { useMenu } from "@/hooks/useMenu";
import { useLanguage } from "@/hooks/useLanguage";
import { MetricCard } from "@/components/common/MetricCard";
import { Button } from "@/components/common/Button";
import { TableGrid } from "@/components/features/tables/TableGrid";
import { OrderCreationModal } from "@/components/features/orders/OrderCreationModal";
import { OrderSummaryDrawer } from "@/components/features/orders/OrderSummaryDrawer";
import { formatCurrency } from "@/utils/formatters";
import { apiService } from "@/services/api";

/**
 * Table Dashboard Container Component.
 * Orchestrates business logic via custom hooks and delegates rendering to dumb presentational components.
 */
export default function DashboardPage() {
  // Business logic isolated in custom hooks
  const {
    tables,
    isLoading,
    errorMessage,
    totalTables,
    occupiedCount,
    availableCount,
    totalActiveRevenue,
    fetchTables,
    handleToggleStatus,
  } = useTables(10000);

  const { foods, categories } = useMenu();
  const { t } = useLanguage();

  // Dialog & Drawer UI States
  const [isOrderModalOpen, setIsOrderModalOpen] = useState<boolean>(false);
  const [selectedTableForOrder, setSelectedTableForOrder] = useState<Table | null>(null);

  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false);
  const [activeDrawerTable, setActiveDrawerTable] = useState<Table | null>(null);
  const [activeDrawerOrder, setActiveDrawerOrder] = useState<Order | null>(null);

  // Handle table card click
  const handleSelectTable = (table: Table) => {
    const activeOrder = table.orders && table.orders.length > 0 ? table.orders[0] : null;

    if (table.status === "occupied" && activeOrder) {
      setActiveDrawerTable(table);
      setActiveDrawerOrder(activeOrder);
      setIsDrawerOpen(true);
    } else {
      setSelectedTableForOrder(table);
      setIsOrderModalOpen(true);
    }
  };

  // Create new order handler
  const handleSaveNewOrder = async (data: {
    tableId: string;
    guestName: string;
    guestPhone?: string;
    items: Array<{ foodId: string; quantity: number; notes?: string }>;
    settleImmediately?: boolean;
  }) => {
    const order = await apiService.createOrder({
      tableId: data.tableId,
      guestName: data.guestName,
      guestPhone: data.guestPhone,
      items: data.items,
    });

    // If user chose "Close & Settle Bill" immediately
    if (data.settleImmediately && order?.id) {
      await apiService.closeOrder(order.id);
    }

    await fetchTables();
  };

  // Close & Settle Bill handler
  const handleSettleBill = async (orderId: string) => {
    await apiService.closeOrder(orderId);
    await fetchTables();
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-ink">
            {t.dashboard.title}
          </h1>
          <p className="text-sm text-ink-muted">
            {t.dashboard.subtitle}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="sm"
            isLoading={isLoading}
            leftIcon={<RefreshCw className="w-3.5 h-3.5" />}
            onClick={() => fetchTables()}
          >
            {t.dashboard.refresh}
          </Button>

          <Button
            variant="primary"
            size="md"
            leftIcon={<Plus className="w-4 h-4" />}
            onClick={() => {
              setSelectedTableForOrder(null);
              setIsOrderModalOpen(true);
            }}
          >
            {t.dashboard.newOrder}
          </Button>
        </div>
      </div>

      {errorMessage && (
        <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-xl font-medium">
          {errorMessage}
        </div>
      )}

      {/* KPI Metrics Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          label={t.dashboard.totalTables}
          value={totalTables}
          icon={<Users className="w-5 h-5 text-slate-600" />}
          variant="neutral"
        />

        <MetricCard
          label={t.dashboard.available}
          value={availableCount}
          icon={<CheckCircle2 className="w-5 h-5 text-emerald-600" />}
          variant="success"
        />

        <MetricCard
          label={t.dashboard.occupied}
          value={occupiedCount}
          icon={<Clock className="w-5 h-5 text-amber-600" />}
          variant="warning"
        />

        <MetricCard
          label={t.dashboard.activeRunningBills}
          value={formatCurrency(totalActiveRevenue)}
          icon={<DollarSign className="w-5 h-5 text-amber-600" />}
          variant="neutral"
        />
      </div>

      {/* Tables Floor Grid */}
      <TableGrid
        tables={tables}
        onSelectTable={handleSelectTable}
        onToggleStatus={handleToggleStatus}
      />

      {/* Order Creation Modal */}
      <OrderCreationModal
        isOpen={isOrderModalOpen}
        onClose={() => {
          setIsOrderModalOpen(false);
          setSelectedTableForOrder(null);
        }}
        onSaveOrder={handleSaveNewOrder}
        initialTable={selectedTableForOrder}
        tables={tables}
        foods={foods}
        categories={categories}
      />

      {/* Active Order Summary Drawer */}
      <OrderSummaryDrawer
        isOpen={isDrawerOpen}
        onClose={() => {
          setIsDrawerOpen(false);
          setActiveDrawerTable(null);
          setActiveDrawerOrder(null);
        }}
        table={activeDrawerTable}
        order={activeDrawerOrder}
        foods={foods}
        onOrderUpdated={fetchTables}
        onSettleBill={handleSettleBill}
      />
    </div>
  );
}
