import express from "express";
import mongoose from "mongoose";
import Order from "../models/Order.js";
import { sendEmail } from "../utils/sendEmail.js";

const router = express.Router();


router.post("/save", async (req, res) => {
  try {
    const {
      userEmail,
      storeId,
      storeName,
      items,
      subtotal,
      tax,
      delivery,
      total,
      orderId,
      paymentMethod,
      paymentStatus,
    } = req.body;

    if (!userEmail || !items || !orderId || !storeName || !storeId) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const formattedItems = (items || []).map(item => ({
      itemId: item._id || item.itemId,
      name: item.name,
      price: item.price,
      quantity: item.quantity,
    }));

    const newOrder = new Order({
      userEmail,
      storeId,
      storeName,
      items: formattedItems,
      subtotal,
      tax,
      delivery,
      total,
      orderId,
      paymentMethod,
      paymentStatus: paymentStatus || "pending",
    });

    await newOrder.save();

    res.status(201).json({
      message: "Order saved successfully",
      order: newOrder,
    });

  } catch (error) {
    console.error("FULL ERROR:", error);
    res.status(500).json({ error: error.message });
  }
});

router.get("/user/:userEmail", async (req, res) => {
  try {
    const orders = await Order.find({
      userEmail: req.params.userEmail,
    }).sort({ createdAt: -1 });

    res.json(orders);
  } catch (error) {
    console.error("Error fetching user orders:", error);
    res.status(500).json({ message: "Server error" });
  }
});

router.get("/", async (req, res) => {
  try {
    const orders = await Order.find()
      .sort({ createdAt: -1 });

    res.json(orders);
  } catch (error) {
    console.error("Error fetching all orders:", error);
    res.status(500).json({ message: "Server error" });
  }
});

router.get("/store/:storeId", async (req, res) => {
  try {
    const { storeId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(storeId)) {
      return res.status(400).json({ message: "Invalid storeId" });
    }

    const orders = await Order.find({ storeId })
      .sort({ createdAt: -1 });

    res.json(orders);
  } catch (error) {
    console.error("Error fetching store orders:", error);
    res.status(500).json({ message: "Server error" });
  }
});

router.get("/:userEmail", async (req, res) => {
  try {
    const orders = await Order.find({
      userEmail: req.params.userEmail,
    }).sort({ createdAt: -1 });

    res.json(orders);
  } catch (error) {
    console.error("Error fetching orders:", error);
    res.status(500).json({ message: "Server error" });
  }
});

router.put("/:orderId/status", async (req, res) => {
  try {
    const { status } = req.body;

    const order = await Order.findOneAndUpdate(
      { orderId: req.params.orderId },
      { status },
      { new: true }
    );

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    if (status === "ready") {
      await sendEmail(
        order.userEmail,
        "Order Ready for Pickup",
        `Your order (${order.orderId}) is ready!`
      );
    }

    res.json({
      message: "Order status updated",
      order,
    });
  } catch (error) {
    console.error("Error updating order status:", error);
    res.status(500).json({ message: "Server error" });
  }
});
router.put("/:orderId/payment", async (req, res) => {
  try {
    const { paymentStatus } = req.body;

    const order = await Order.findOneAndUpdate(
      { orderId: req.params.orderId },
      { paymentStatus },
      { new: true }
    );

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    res.json({
      message: "Payment status updated",
      order,
    });
  } catch (error) {
    console.error("Error updating payment:", error);
    res.status(500).json({ message: "Server error" });
  }
});
router.delete("/:orderId", async (req, res) => {
  try {
    const order = await Order.findOneAndDelete({
      orderId: req.params.orderId,
    });

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    res.json({ message: "Order deleted successfully" });
  } catch (error) {
    console.error("Error deleting order:", error);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;