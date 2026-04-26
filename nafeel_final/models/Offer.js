import mongoose from "mongoose";

const offerSchema = new mongoose.Schema({
  storeId: { type: mongoose.Schema.Types.ObjectId, ref: "Store" },
  discount: Number,
  type: { type: String, enum: ["percentage", "fixed"] },
  validTill: Date,
});

export default mongoose.model("Offer", offerSchema);