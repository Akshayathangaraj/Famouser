import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  storeId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Store",
    required: true,
  },
  name: String,
  price: Number,
  image: String,
  category: String,
}, { timestamps: true });

export default mongoose.model("Product", productSchema);