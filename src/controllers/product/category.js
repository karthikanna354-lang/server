import Category from "../../models/category.js";
import { isInKadapa } from "../../utils/locationUtils.js";

export const getAllCategories = async (req, reply) => {
  try {
    const { latitude, longitude } = req.query;
    
    let filter = {};
    
    // If location provided, check if user is in Kadapa
    if (latitude && longitude) {
      const userLat = parseFloat(latitude);
      const userLon = parseFloat(longitude);
      const inKadapa = isInKadapa(userLat, userLon);
      
      // If user is NOT in Kadapa, exclude quickDeliveryOnly categories (Grocery & Fast Delivery)
      if (!inKadapa) {
        filter.quickDeliveryOnly = { $ne: true };
      }
    }
    
    const categories = await Category.find(filter);
    return reply.send(categories);
  } catch (error) {
    return reply.status(500).send({ message: "An error occurred", error });
  }
};
