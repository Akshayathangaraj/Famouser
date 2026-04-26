import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

// Existing routes
import authRoutes from "./routes/auth.js";
import orderRoutes from "./routes/orders.js";
import rewardRoutes from "./routes/rewards.js";

// 🆕 Vendor system routes
import vendorRoutes from "./routes/vendorRoutes.js";
import storeRoutes from "./routes/storeRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import offerRoutes from "./routes/offerRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(cors());
app.use(express.json());

// ✅ MongoDB Connection (use env instead of hardcoded)
mongoose
  .connect(process.env.MONGO_URI || "mongodb://localhost:27017/nafeel_app")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

// ✅ Routes (OLD)
app.use("/api/auth", authRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/rewards", rewardRoutes);

// ✅ Routes (NEW - Vendor Module)
app.use("/api/vendor", vendorRoutes);
app.use("/api/store", storeRoutes);
app.use("/api/product", productRoutes);
app.use("/api/offers", offerRoutes);

// Debug logs
console.log("EMAIL:", process.env.EMAIL_USER);
console.log("PASS:", process.env.EMAIL_PASS);

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});