import mongoose from "mongoose";

const categoryScehma = new mongoose.Schema({
  name: { type: String, required: true },
  image: { type: String, required: true },
  quickDeliveryOnly: { type: Boolean, default: false }, // true for Grocery & Fast Delivery items (Kadapa only)
});

const Category = mongoose.model("Category", categoryScehma);

export default Category;
