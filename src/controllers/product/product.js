import Product from "../../models/products.js";

export const getProductsByCategoryId = async (req, reply) => {
  const { categoryId } = req.params;
  const { subcategoryId } = req.query;

  try {
    let filter = { category: categoryId };
    
    // If subcategory is specified, filter by it
    if (subcategoryId) {
      filter.subcategory = subcategoryId;
    }

    const products = await Product.find(filter)
      .populate('subcategory', 'name deliveryType')
      .select("-category")
      .exec();

    return reply.send(products);
  } catch (error) {
    return reply.status(500).send({ message: "An error occurred", error });
  }
};

export const getProductsBySubCategoryId = async (req, reply) => {
  const { subcategoryId } = req.params;

  try {
    const products = await Product.find({ subcategory: subcategoryId })
      .populate('subcategory', 'name deliveryType')
      .exec();

    return reply.send(products);
  } catch (error) {
    return reply.status(500).send({ message: "An error occurred", error });
  }
};
