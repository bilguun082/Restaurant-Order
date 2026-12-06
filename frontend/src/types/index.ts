export type TableStatus = "available" | "occupied" | "reserved";
export type OrderStatus = "open" | "in_progress" | "completed" | "cancelled";

export interface Category {
  id: string;
  name: string;
  description?: string | null;
  _count?: {
    foods: number;
  };
}

export interface Food {
  id: string;
  name: string;
  price: number;
  categoryId: string;
  category?: Category;
  isAvailable: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface Guest {
  id: string;
  name: string;
  phone?: string | null;
}

export interface OrderItem {
  id?: string;
  orderId?: string;
  foodId: string;
  food?: Food;
  quantity: number;
  unitPrice: number;
  notes?: string | null;
}

export interface Order {
  id: string;
  tableId: string;
  table?: Table;
  guestId?: string | null;
  guest?: Guest | null;
  status: OrderStatus;
  createdAt: string;
  updatedAt?: string;
  totalAmount: number;
  items: OrderItem[];
}

export interface Table {
  id: string;
  tableNumber: number;
  capacity: number;
  status: TableStatus;
  orders?: Order[];
}
