import { OrderItem } from "@/types";

/**
 * Business logic calculations for orders.
 * Kept isolated in utils to facilitate unit testing and avoid math inside UI templates.
 */

interface CalculableItem {
  quantity: number;
  unitPrice?: number;
  food?: {
    price: number;
  };
}

export function calculateOrderTotal(items: CalculableItem[]): number {
  return items.reduce((sum, item) => {
    // Prefer snapshot unitPrice if recorded; fallback to current food price
    const price = item.unitPrice !== undefined ? item.unitPrice : (item.food?.price || 0);
    return sum + price * item.quantity;
  }, 0);
}

export function calculateTotalItemsCount(items: Array<{ quantity: number }>): number {
  return items.reduce((count, item) => count + item.quantity, 0);
}
