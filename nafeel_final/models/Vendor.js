import mongoose from "mongoose";

const vendorSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  storeId: { type: mongoose.Schema.Types.ObjectId, ref: "Store" },
});

export default mongoose.model("Vendor", vendorSchema);