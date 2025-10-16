import mongoose from "mongoose";

const subcategorySchema = new mongoose.Schema({
  name: { type: String, required: true },
  image: { type: String, required: true },
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Category",
    required: true,
  },
  deliveryType: {
    type: String,
    enum: ["quick", "scheduled", "both"],
    default: "both",
    required: true,
  },
});

const SubCategory = mongoose.model("SubCategory", subcategorySchema);

export default SubCategory;
