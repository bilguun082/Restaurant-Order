import prisma from "../config/db.js";

export interface CreateFoodInput {
  name: string;
  price: number;
  categoryId: string;
  isAvailable?: boolean;
}

export interface UpdateFoodInput {
  name?: string;
  price?: number;
  categoryId?: string;
  isAvailable?: boolean;
}

export interface FoodFilter {
  categoryId?: string;
  isAvailable?: boolean;
}

export class FoodService {
  static async createFood(input: CreateFoodInput) {
    const category = await prisma.category.findUnique({
      where: { id: input.categoryId },
    });
    if (!category) {
      throw new Error(`Category with ID ${input.categoryId} not found`);
    }

    return prisma.food.create({
      data: {
        name: input.name,
        price: Number(input.price),
        categoryId: input.categoryId,
        isAvailable: input.isAvailable !== undefined ? input.isAvailable : true,
      },
      include: {
        category: true,
      },
    });
  }

  static async getFoods(filter: FoodFilter = {}) {
    const where: any = {};
    if (filter.categoryId) {
      where.categoryId = filter.categoryId;
    }
    if (filter.isAvailable !== undefined) {
      where.isAvailable = filter.isAvailable;
    }

    return prisma.food.findMany({
      where,
      include: {
        category: true,
      },
      orderBy: {
        name: "asc",
      },
    });
  }

  static async getFoodById(id: string) {
    const food = await prisma.food.findUnique({
      where: { id },
      include: {
        category: true,
      },
    });
    if (!food) {
      throw new Error(`Food with ID ${id} not found`);
    }
    return food;
  }

  static async updateFood(id: string, input: UpdateFoodInput) {
    await this.getFoodById(id);

    if (input.categoryId) {
      const category = await prisma.category.findUnique({
        where: { id: input.categoryId },
      });
      if (!category) {
        throw new Error(`Category with ID ${input.categoryId} not found`);
      }
    }

    return prisma.food.update({
      where: { id },
      data: {
        ...(input.name !== undefined && { name: input.name }),
        ...(input.price !== undefined && { price: Number(input.price) }),
        ...(input.categoryId !== undefined && { categoryId: input.categoryId }),
        ...(input.isAvailable !== undefined && { isAvailable: input.isAvailable }),
      },
      include: {
        category: true,
      },
    });
  }

  static async deleteFood(id: string) {
    await this.getFoodById(id);

    // Check if food has order history
    const orderItemsCount = await prisma.orderItem.count({
      where: { foodId: id },
    });

    if (orderItemsCount > 0) {
      // Soft-delete if order history exists
      const updatedFood = await prisma.food.update({
        where: { id },
        data: { isAvailable: false },
        include: { category: true },
      });
      return {
        message: "Food item has existing order history; soft-deleted by setting is_available to false.",
        softDeleted: true,
        food: updatedFood,
      };
    } else {
      // Hard delete
      const deletedFood = await prisma.food.delete({
        where: { id },
      });
      return {
        message: "Food item permanently deleted.",
        softDeleted: false,
        food: deletedFood,
      };
    }
  }
}
