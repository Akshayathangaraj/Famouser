import mongoose from "mongoose";

const storeSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    ownerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Vendor",
      required: true,
    },

    // ✅ SIMPLIFIED LOCATION
    location: {
      address: {
        type: String,
        default: "",
      },
    },

    category: {
      type: String,
      default: "General Store",
    },

    image: {
      type: String,
      default: "https://dummyimage.com/300x200",
    },

    deliveryTime: {
      type: String,
      default: "20-30 mins",
    },

    priceRange: {
      type: String,
      default: "₹₹",
    },

    isOpen: {
      type: Boolean,
      default: true,
    },

    ratings: {
      average: { type: Number, default: 4.2 },
      count: { type: Number, default: 0 },
    },
  },
  { timestamps: true }
);

export default mongoose.model("Store", storeSchema);