import express from "express";
import {
  createStore,
  getStore,
  getMyStore,
  updateStore,
  toggleStore,
  getAllStores   
} from "../controllers/storeController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/create", protect, createStore);
router.get("/all", getAllStores);
router.get("/my", protect, getMyStore);
router.get("/:id", getStore);
router.put("/update", protect, updateStore);
router.put("/toggle-open", protect, toggleStore);

export default router;
