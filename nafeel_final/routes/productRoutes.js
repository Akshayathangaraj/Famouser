import express from "express";
import Product from "../models/Product.js";

const router = express.Router();

router.post("/add", async (req, res) => {
  const product = await Product.create(req.body);
  res.json(product);
});

router.get("/store/:storeId", async (req, res) => {
  const products = await Product.find({ storeId: req.params.storeId });
  res.json(products);
});

router.delete("/delete/:id", async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

export default router;