import SubCategory from "../../models/subcategory.js";
import { isInKadapa } from "../../utils/locationUtils.js";

export const getSubCategoriesByCategoryId = async (req, reply) => {
  const { categoryId } = req.params;
  const { latitude, longitude, deliveryType } = req.query;

  try {
    let filter = { category: categoryId };

    // If delivery type is specified, filter by it
    if (deliveryType) {
      // For quick delivery, show only 'quick' and 'both'
      if (deliveryType === 'quick') {
        filter.deliveryType = { $in: ['quick', 'both'] };
      }
      // For scheduled delivery, show only 'scheduled' and 'both'
      else if (deliveryType === 'scheduled') {
        filter.deliveryType = { $in: ['scheduled', 'both'] };
      }
    }

    // If location provided and user is NOT in Kadapa, exclude quick-only subcategories
    if (latitude && longitude) {
      const userLat = parseFloat(latitude);
      const userLon = parseFloat(longitude);
      const inKadapa = isInKadapa(userLat, userLon);

      if (!inKadapa) {
        // Exclude quick-only subcategories for non-Kadapa users
        filter.deliveryType = { $ne: 'quick' };
      }
    }

    const subcategories = await SubCategory.find(filter)
      .populate('category', 'name')
      .exec();

    return reply.send(subcategories);
  } catch (error) {
    return reply.status(500).send({ message: "An error occurred", error });
  }
};

export const getAllSubCategories = async (req, reply) => {
  const { latitude, longitude, deliveryType } = req.query;

  try {
    let filter = {};

    // If delivery type is specified, filter by it
    if (deliveryType) {
      if (deliveryType === 'quick') {
        filter.deliveryType = { $in: ['quick', 'both'] };
      } else if (deliveryType === 'scheduled') {
        filter.deliveryType = { $in: ['scheduled', 'both'] };
      }
    }

    // If location provided and user is NOT in Kadapa, exclude quick-only subcategories
    if (latitude && longitude) {
      const userLat = parseFloat(latitude);
      const userLon = parseFloat(longitude);
      const inKadapa = isInKadapa(userLat, userLon);

      if (!inKadapa) {
        filter.deliveryType = { $ne: 'quick' };
      }
    }

    const subcategories = await SubCategory.find(filter)
      .populate('category', 'name')
      .exec();

    return reply.send(subcategories);
  } catch (error) {
    return reply.status(500).send({ message: "An error occurred", error });
  }
};
