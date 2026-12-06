import prisma from "../config/db.js";

export class CategoryService {
  static async getCategories() {
    return prisma.category.findMany({
      include: {
        _count: {
          select: { foods: true },
        },
      },
      orderBy: {
        name: "asc",
      },
    });
  }

  static async getCategoryById(id: string) {
    const category = await prisma.category.findUnique({
      where: { id },
      include: {
        foods: true,
      },
    });
    if (!category) {
      throw new Error(`Category with ID ${id} not found`);
    }
    return category;
  }

  static async createCategory(name: string, description?: string) {
    const existing = await prisma.category.findUnique({
      where: { name },
    });
    if (existing) {
      throw new Error(`Category '${name}' already exists`);
    }

    return prisma.category.create({
      data: {
        name,
        description,
      },
    });
  }
}
