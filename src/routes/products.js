import { getAllCategories } from "../controllers/product/category.js";
import { getProductsByCategoryId, getProductsBySubCategoryId } from "../controllers/product/product.js";
import { getAllSubCategories, getSubCategoriesByCategoryId } from "../controllers/product/subcategory.js";

export const categoryRoutes = async (fastify, options) => {
  fastify.get("/categories", getAllCategories);
};

export const subcategoryRoutes = async (fastify, options) => {
  fastify.get("/subcategories", getAllSubCategories);
  fastify.get("/subcategories/:categoryId", getSubCategoriesByCategoryId);
};

export const productRoutes = async (fastify, options) => {
  fastify.get("/products/:categoryId", getProductsByCategoryId);
  fastify.get("/products/subcategory/:subcategoryId", getProductsBySubCategoryId);
};
