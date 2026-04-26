import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    userEmail: {
      type: String,
      required: true,
    },

    storeId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Store",
      required: true,
    },
    storeName: {
      type: String,
      required: true,
    },

    items: [
      {
        itemId: String,
        name: String,
        price: Number,
        quantity: Number,
      },
    ],

    // 💰 BILLING
    subtotal: Number,
    tax: Number,
    delivery: Number,
    total: Number,

    orderId: {
      type: String,
      required: true,
      unique: true,
    },

    status: {
      type: String,
      enum: ["placed", "preparing", "ready", "delivered", "completed"],
      default: "placed",
    },

    paymentMethod: String,

    paymentStatus: {
      type: String,
      enum: ["paid", "pending"],
      default: "pending",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Order", orderSchema);