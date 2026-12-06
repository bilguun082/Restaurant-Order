import { Router, Request, Response } from "express";
import { CategoryService } from "../services/categoryService.js";

const router = Router();

// GET /api/categories - List all categories
router.get("/", async (req: Request, res: Response) => {
  try {
    const categories = await CategoryService.getCategories();
    res.json(categories);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/categories/:id - Get category by ID
router.get("/:id", async (req: Request, res: Response) => {
  try {
    const id = String(req.params.id);
    const category = await CategoryService.getCategoryById(id);
    res.json(category);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
});

// POST /api/categories - Create category
router.post("/", async (req: Request, res: Response) => {
  try {
    const { name, description } = req.body;
    if (!name) {
      return res.status(400).json({ error: "name is required" });
    }
    const category = await CategoryService.createCategory(name, description);
    res.status(201).json(category);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

export default router;
