import prisma from "../config/db.js";
import { OrderStatus, TableStatus } from "@prisma/client";

export interface OrderItemInput {
  foodId: string;
  quantity: number;
  notes?: string;
}

export interface CreateOrderInput {
  tableId: string;
  guestId?: string;
  guestName?: string;
  guestPhone?: string;
  items: OrderItemInput[];
}

export interface UpdateOrderItemsInput {
  items?: OrderItemInput[];
  status?: OrderStatus;
}

export class OrderService {
  static async createOrder(input: CreateOrderInput) {
    if (!input.items || input.items.length === 0) {
      throw new Error("Order must contain at least one item");
    }

    // Verify table exists
    const table = await prisma.table.findUnique({
      where: { id: input.tableId },
    });
    if (!table) {
      throw new Error(`Table with ID ${input.tableId} not found`);
    }

    // Handle guest: use existing guestId or create guest
    let guestId = input.guestId;
    if (!guestId && input.guestName) {
      const newGuest = await prisma.guest.create({
        data: {
          name: input.guestName || "Walk-in Guest",
          phone: input.guestPhone || null,
        },
      });
      guestId = newGuest.id;
    } else if (!guestId) {
      const defaultGuest = await prisma.guest.create({
        data: {
          name: "Walk-in Guest",
        },
      });
      guestId = defaultGuest.id;
    }

    // Fetch foods to get snapshot prices
    const foodIds = input.items.map((item) => item.foodId);
    const foods = await prisma.food.findMany({
      where: { id: { in: foodIds } },
    });
    const foodMap = new Map(foods.map((f) => [f.id, f]));

    for (const item of input.items) {
      const food = foodMap.get(item.foodId);
      if (!food) {
        throw new Error(`Food with ID ${item.foodId} not found`);
      }
      if (!food.isAvailable) {
        throw new Error(`Food item '${food.name}' is currently unavailable`);
      }
    }

    // Calculate total amount
    let totalAmount = 0;
    const orderItemsData = input.items.map((item) => {
      const food = foodMap.get(item.foodId)!;
      const quantity = Math.max(1, item.quantity);
      const unitPrice = food.price;
      totalAmount += unitPrice * quantity;
      return {
        foodId: item.foodId,
        quantity,
        unitPrice,
        notes: item.notes || null,
      };
    });

    // Create order and items
    const order = await prisma.order.create({
      data: {
        tableId: input.tableId,
        guestId,
        status: OrderStatus.open,
        totalAmount,
        items: {
          create: orderItemsData,
        },
      },
      include: {
        table: true,
        guest: true,
        items: {
          include: {
            food: true,
          },
        },
      },
    });

    // Mark table as occupied
    await prisma.table.update({
      where: { id: input.tableId },
      data: { status: TableStatus.occupied },
    });

    return order;
  }

  static async getOrders(filter: { status?: OrderStatus; tableId?: string } = {}) {
    const where: any = {};
    if (filter.status) {
      where.status = filter.status;
    }
    if (filter.tableId) {
      where.tableId = filter.tableId;
    }

    return prisma.order.findMany({
      where,
      include: {
        table: true,
        guest: true,
        items: {
          include: {
            food: {
              include: {
                category: true,
              },
            },
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });
  }

  static async getOrderById(id: string) {
    const order = await prisma.order.findUnique({
      where: { id },
      include: {
        table: true,
        guest: true,
        items: {
          include: {
            food: {
              include: {
                category: true,
              },
            },
          },
        },
      },
    });

    if (!order) {
      throw new Error(`Order with ID ${id} not found`);
    }

    return order;
  }

  static async updateOrder(id: string, input: UpdateOrderItemsInput) {
    const existingOrder = await this.getOrderById(id);

    if (existingOrder.status === OrderStatus.completed) {
      throw new Error("Cannot modify an already completed order");
    }

    // If new items are provided, replace items or recalculate
    if (input.items && input.items.length > 0) {
      const foodIds = input.items.map((i) => i.foodId);
      const foods = await prisma.food.findMany({
        where: { id: { in: foodIds } },
      });
      const foodMap = new Map(foods.map((f) => [f.id, f]));

      let newTotal = 0;
      const newItemsData = input.items.map((item) => {
        const food = foodMap.get(item.foodId);
        if (!food) {
          throw new Error(`Food with ID ${item.foodId} not found`);
        }
        const quantity = Math.max(1, item.quantity);
        const unitPrice = food.price;
        newTotal += unitPrice * quantity;
        return {
          foodId: item.foodId,
          quantity,
          unitPrice,
          notes: item.notes || null,
        };
      });

      // Delete old items and insert updated items
      await prisma.orderItem.deleteMany({
        where: { orderId: id },
      });

      await prisma.order.update({
        where: { id },
        data: {
          totalAmount: newTotal,
          ...(input.status && { status: input.status }),
          items: {
            create: newItemsData,
          },
        },
      });
    } else if (input.status) {
      await prisma.order.update({
        where: { id },
        data: { status: input.status },
      });
    }

    return this.getOrderById(id);
  }

  static async closeOrder(id: string) {
    const order = await this.getOrderById(id);

    // Recompute total amount based on current items
    const totalAmount = order.items.reduce((sum, item) => {
      return sum + item.unitPrice * item.quantity;
    }, 0);

    const closedOrder = await prisma.order.update({
      where: { id },
      data: {
        status: OrderStatus.completed,
        totalAmount,
      },
      include: {
        table: true,
        guest: true,
        items: {
          include: {
            food: true,
          },
        },
      },
    });

    // Check if table has any other open or in_progress orders
    const otherActiveOrders = await prisma.order.count({
      where: {
        tableId: order.tableId,
        status: { in: [OrderStatus.open, OrderStatus.in_progress] },
      },
    });

    // Free the table if no active orders remain
    if (otherActiveOrders === 0) {
      await prisma.table.update({
        where: { id: order.tableId },
        data: { status: TableStatus.available },
      });
    }

    return closedOrder;
  }
}
