import express from "express";
import Offer from "../models/Offer.js";

const router = express.Router();

router.post("/create", async (req, res) => {
  try {
    const { storeId, discount, type, validTill } = req.body;

    const offer = new Offer({
      storeId,
      discount,
      type,
      validTill,
    });

    await offer.save();

    res.status(201).json({
      message: "Offer created successfully",
      offer,
    });
  } catch (error) {
    console.error("Error creating offer:", error);
    res.status(500).json({ message: "Server error" });
  }
});

router.get("/:storeId", async (req, res) => {
  try {
    const offers = await Offer.find({
      storeId: req.params.storeId,
    });

    res.json(offers);
  } catch (error) {
    console.error("Error fetching offers:", error);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;