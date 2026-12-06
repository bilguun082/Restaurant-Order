import prisma from "../config/db.js";
import { TableStatus } from "@prisma/client";

export class TableService {
  static async getTables() {
    return prisma.table.findMany({
      include: {
        orders: {
          where: {
            status: { in: ["open", "in_progress"] },
          },
          include: {
            guest: true,
            items: {
              include: {
                food: true,
              },
            },
          },
        },
      },
      orderBy: {
        tableNumber: "asc",
      },
    });
  }

  static async getTableById(id: string) {
    const table = await prisma.table.findUnique({
      where: { id },
      include: {
        orders: {
          where: {
            status: { in: ["open", "in_progress"] },
          },
          include: {
            guest: true,
            items: {
              include: {
                food: true,
              },
            },
          },
        },
      },
    });
    if (!table) {
      throw new Error(`Table with ID ${id} not found`);
    }
    return table;
  }

  static async createTable(tableNumber: number, capacity: number, status: TableStatus = TableStatus.available) {
    const existing = await prisma.table.findUnique({
      where: { tableNumber },
    });
    if (existing) {
      throw new Error(`Table number ${tableNumber} already exists`);
    }

    return prisma.table.create({
      data: {
        tableNumber,
        capacity,
        status,
      },
    });
  }

  static async updateTableStatus(id: string, status: TableStatus) {
    return prisma.table.update({
      where: { id },
      data: { status },
    });
  }
}
