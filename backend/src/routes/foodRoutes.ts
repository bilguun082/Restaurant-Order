import { Router, Request, Response } from "express";
import { FoodService } from "../services/foodService.js";

const router = Router();

// POST /api/foods - Add a new food item
router.post("/", async (req: Request, res: Response) => {
  try {
    const { name, price, category_id, categoryId, is_available, isAvailable } = req.body;
    const catId = category_id || categoryId;
    const available = is_available !== undefined ? is_available : isAvailable;

    if (!name || price === undefined || !catId) {
      return res.status(400).json({ error: "Missing required fields: name, price, category_id" });
    }

    const food = await FoodService.createFood({
      name,
      price: Number(price),
      categoryId: catId,
      isAvailable: available !== undefined ? Boolean(available) : true,
    });

    res.status(201).json(food);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

// GET /api/foods - List all food items (supports filtering by category_id or is_available)
router.get("/", async (req: Request, res: Response) => {
  try {
    const { category_id, categoryId, is_available, isAvailable } = req.query;
    const catId = (category_id || categoryId) as string | undefined;
    const availParam = is_available !== undefined ? is_available : isAvailable;
    const available = availParam !== undefined ? availParam === "true" : undefined;

    const foods = await FoodService.getFoods({
      categoryId: catId,
      isAvailable: available,
    });

    res.json(foods);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/foods/:id - Fetch detailed info for a single food item
router.get("/:id", async (req: Request, res: Response) => {
  try {
    const id = String(req.params.id);
    const food = await FoodService.getFoodById(id);
    res.json(food);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
});

// PUT & PATCH /api/foods/:id - Modify price, name, category, or availability status
const updateHandler = async (req: Request, res: Response) => {
  try {
    const id = String(req.params.id);
    const { name, price, category_id, categoryId, is_available, isAvailable } = req.body;
    const catId = category_id || categoryId;
    const availParam = is_available !== undefined ? is_available : isAvailable;

    const updated = await FoodService.updateFood(id, {
      ...(name !== undefined && { name }),
      ...(price !== undefined && { price: Number(price) }),
      ...(catId !== undefined && { categoryId: catId }),
      ...(availParam !== undefined && { isAvailable: Boolean(availParam) }),
    });

    res.json(updated);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};

router.put("/:id", updateHandler);
router.patch("/:id", updateHandler);

// DELETE /api/foods/:id - Remove or soft-delete if order history exists
router.delete("/:id", async (req: Request, res: Response) => {
  try {
    const id = String(req.params.id);
    const result = await FoodService.deleteFood(id);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

export default router;
