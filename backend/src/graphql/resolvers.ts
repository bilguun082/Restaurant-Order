import { FoodService } from "../services/foodService.js";
import { OrderService } from "../services/orderService.js";
import { TableService } from "../services/tableService.js";
import { CategoryService } from "../services/categoryService.js";
import prisma from "../config/db.js";

export const resolvers = {
  Query: {
    foods: async (_: any, args: { categoryId?: string; isAvailable?: boolean }) => {
      return FoodService.getFoods({
        categoryId: args.categoryId,
        isAvailable: args.isAvailable,
      });
    },
    food: async (_: any, args: { id: string }) => {
      return FoodService.getFoodById(args.id);
    },
    categories: async () => {
      return CategoryService.getCategories();
    },
    category: async (_: any, args: { id: string }) => {
      return CategoryService.getCategoryById(args.id);
    },
    tables: async () => {
      return TableService.getTables();
    },
    table: async (_: any, args: { id: string }) => {
      return TableService.getTableById(args.id);
    },
    orders: async (_: any, args: { status?: any; tableId?: string }) => {
      return OrderService.getOrders(args);
    },
    order: async (_: any, args: { id: string }) => {
      return OrderService.getOrderById(args.id);
    },
  },

  Mutation: {
    createFood: async (_: any, { input }: { input: any }) => {
      return FoodService.createFood(input);
    },
    updateFood: async (_: any, { id, input }: { id: string; input: any }) => {
      return FoodService.updateFood(id, input);
    },
    deleteFood: async (_: any, { id }: { id: string }) => {
      return FoodService.deleteFood(id);
    },
    createOrder: async (_: any, { input }: { input: any }) => {
      return OrderService.createOrder(input);
    },
    updateOrder: async (_: any, { id, input }: { id: string; input: any }) => {
      return OrderService.updateOrder(id, input);
    },
    closeOrder: async (_: any, { id }: { id: string }) => {
      return OrderService.closeOrder(id);
    },
    createTable: async (_: any, { tableNumber, capacity }: { tableNumber: number; capacity: number }) => {
      return TableService.createTable(tableNumber, capacity);
    },
    updateTableStatus: async (_: any, { id, status }: { id: string; status: any }) => {
      return TableService.updateTableStatus(id, status);
    },
    createCategory: async (_: any, { name, description }: { name: string; description?: string }) => {
      return CategoryService.createCategory(name, description);
    },
  },

  Food: {
    category: async (parent: any) => {
      if (parent.category) return parent.category;
      return prisma.category.findUnique({ where: { id: parent.categoryId } });
    },
  },

  Category: {
    foods: async (parent: any) => {
      if (parent.foods) return parent.foods;
      return prisma.food.findMany({ where: { categoryId: parent.id } });
    },
  },

  Table: {
    orders: async (parent: any) => {
      if (parent.orders) return parent.orders;
      return prisma.order.findMany({ where: { tableId: parent.id } });
    },
  },

  Order: {
    table: async (parent: any) => {
      if (parent.table) return parent.table;
      return prisma.table.findUnique({ where: { id: parent.tableId } });
    },
    guest: async (parent: any) => {
      if (parent.guest) return parent.guest;
      if (!parent.guestId) return null;
      return prisma.guest.findUnique({ where: { id: parent.guestId } });
    },
    createdAt: (parent: any) => {
      return parent.createdAt instanceof Date ? parent.createdAt.toISOString() : String(parent.createdAt);
    },
    items: async (parent: any) => {
      if (parent.items) return parent.items;
      return prisma.orderItem.findMany({
        where: { orderId: parent.id },
        include: { food: true },
      });
    },
  },

  OrderItem: {
    food: async (parent: any) => {
      if (parent.food) return parent.food;
      return prisma.food.findUnique({ where: { id: parent.foodId } });
    },
  },
};
