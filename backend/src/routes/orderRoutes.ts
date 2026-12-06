import { Router, Request, Response } from "express";
import { OrderService } from "../services/orderService.js";
import { OrderStatus } from "@prisma/client";

const router = Router();

// POST /api/orders - Create new order assigned to a table_id
router.post("/", async (req: Request, res: Response) => {
  try {
    const { table_id, tableId, guest_id, guestId, guest_name, guestName, guest_phone, guestPhone, items } = req.body;
    const tId = table_id || tableId;
    const gId = guest_id || guestId;
    const gName = guest_name || guestName;
    const gPhone = guest_phone || guestPhone;

    if (!tId) {
      return res.status(400).json({ error: "Missing required field: table_id" });
    }

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: "Order must contain at least one item in 'items' array" });
    }

    const formattedItems = items.map((item: any) => ({
      foodId: item.food_id || item.foodId,
      quantity: Number(item.quantity) || 1,
      notes: item.notes || "",
    }));

    const order = await OrderService.createOrder({
      tableId: tId,
      guestId: gId,
      guestName: gName,
      guestPhone: gPhone,
      items: formattedItems,
    });

    res.status(201).json(order);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

// GET /api/orders - Lists all orders (supports filter by status or table_id)
router.get("/", async (req: Request, res: Response) => {
  try {
    const { status, table_id, tableId } = req.query;
    const tId = (table_id || tableId) as string | undefined;
    const orderStatus = status as OrderStatus | undefined;

    const orders = await OrderService.getOrders({
      status: orderStatus,
      tableId: tId,
    });

    res.json(orders);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/orders/:id - Retrieves full bill with table, guest, items, unit prices, total sum
router.get("/:id", async (req: Request, res: Response) => {
  try {
    const id = String(req.params.id);
    const order = await OrderService.getOrderById(id);
    res.json(order);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
});

// PUT / PATCH /api/orders/:id - Modifies items, adjusts quantities, edits special instructions
const updateOrderHandler = async (req: Request, res: Response) => {
  try {
    const id = String(req.params.id);
    const { items, status } = req.body;

    let formattedItems;
    if (items && Array.isArray(items)) {
      formattedItems = items.map((item: any) => ({
        foodId: item.food_id || item.foodId,
        quantity: Number(item.quantity) || 1,
        notes: item.notes || "",
      }));
    }

    const updated = await OrderService.updateOrder(id, {
      items: formattedItems,
      status: status as OrderStatus,
    });

    res.json(updated);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};

router.put("/:id", updateOrderHandler);
router.patch("/:id", updateOrderHandler);

// POST / PATCH /api/orders/:id/close - Finalizes bill, status 'completed', frees table 'available'
const closeOrderHandler = async (req: Request, res: Response) => {
  try {
    const id = String(req.params.id);
    const finalized = await OrderService.closeOrder(id);
    res.json({
      message: "Order finalized and settled successfully. Table is now available.",
      order: finalized,
    });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};

router.post("/:id/close", closeOrderHandler);
router.patch("/:id/close", closeOrderHandler);

export default router;
