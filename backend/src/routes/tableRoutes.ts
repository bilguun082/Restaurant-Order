import { Router, Request, Response } from "express";
import { TableService } from "../services/tableService.js";
import { TableStatus } from "@prisma/client";

const router = Router();

// GET /api/tables - List all tables with active orders
router.get("/", async (req: Request, res: Response) => {
  try {
    const tables = await TableService.getTables();
    res.json(tables);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/tables/:id - Single table
router.get("/:id", async (req: Request, res: Response) => {
  try {
    const id = String(req.params.id);
    const table = await TableService.getTableById(id);
    res.json(table);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
});

// POST /api/tables - Create new table
router.post("/", async (req: Request, res: Response) => {
  try {
    const { table_number, tableNumber, capacity, status } = req.body;
    const num = table_number !== undefined ? Number(table_number) : Number(tableNumber);
    const cap = Number(capacity) || 4;

    if (!num) {
      return res.status(400).json({ error: "table_number is required" });
    }

    const table = await TableService.createTable(num, cap, status as TableStatus);
    res.status(201).json(table);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

// PATCH /api/tables/:id/status - Update table status
router.patch("/:id/status", async (req: Request, res: Response) => {
  try {
    const id = String(req.params.id);
    const { status } = req.body;
    if (!status || !Object.values(TableStatus).includes(status)) {
      return res.status(400).json({ error: `Invalid status. Must be one of: ${Object.values(TableStatus).join(", ")}` });
    }

    const table = await TableService.updateTableStatus(id, status);
    res.json(table);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

export default router;
