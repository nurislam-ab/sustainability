import { Product, ProductCategory } from "../models/index.js";
import { Op } from "sequelize";

// Create a new product category
export const createProductCategory = async (req, res) => {
  const { name } = req.body;

  try {
    const newCategory = await ProductCategory.create({ name });
    res.status(201).json(newCategory);
  } catch (err) {
    console.error("Error creating product category:", err);
    res.status(500).send("Server error");
  }
};

// Get all product categories
export const getProductCategories = async (req, res) => {
  try {
    const categories = await ProductCategory.findAll();
    res.json(categories);
  } catch (err) {
    console.error("Error fetching product categories:", err);
    res.status(500).send("Server error");
  }
};

// Get a single product category by ID
export const getProductCategoryById = async (req, res) => {
  const { id } = req.params;

  try {
    const category = await ProductCategory.findByPk(id);
    if (category) {
      res.json(category);
    } else {
      res.status(404).send("Product category not found");
    }
  } catch (err) {
    console.error("Error fetching product category:", err);
    res.status(500).send("Server error");
  }
};

// Update a product category
export const updateProductCategory = async (req, res) => {
  const { id } = req.params;
  const { name } = req.body;

  try {
    const category = await ProductCategory.findByPk(id);
    if (category) {
      category.name = name;
      await category.save();
      res.json(category);
    } else {
      res.status(404).send("Product category not found");
    }
  } catch (err) {
    console.error("Error updating product category:", err);
    res.status(500).send("Server error");
  }
};

// Delete a product category
export const deleteProductCategory = async (req, res) => {
  const { id } = req.params;

  try {
    const category = await ProductCategory.findByPk(id);
    if (category) {
      await category.destroy();
      res.sendStatus(204);
    } else {
      res.status(404).send("Product category not found");
    }
  } catch (err) {
    console.error("Error deleting product category:", err);
    res.status(500).send("Server error");
  }
};

export const bulkDeleteProductCategories = async (req, res) => {
  const categoryIds = req.body.ids;

  try {
    // Reassign products to "Other" category
    await reassignProductsToOtherCategory(categoryIds);

    // Delete product categories, excluding the "Other" category
    const deleteResult = await ProductCategory.destroy({
      where: {
        id: {
          [Op.in]: categoryIds,
          [Op.ne]: await getOtherCategoryId(), // Exclude "Other" category from deletion
        },
      },
    });

    res.status(200).json({
      message: "Product categories deleted successfully",
      deleteResult,
    });
  } catch (error) {
    console.error("Failed to delete product categories:", error);
    res.status(500).json({ error: "Failed to delete product categories" });
  }
};

const reassignProductsToOtherCategory = async (categoryIds) => {
  try {
    const otherCategory = await getOrCreateOtherCategory();

    // Find all products related to the categories to be deleted, including their category details
    const products = await Product.findAll({
      where: {
        category_id: {
          [Op.in]: categoryIds,
        },
      },
      include: [{ model: ProductCategory, as: "productCategory" }], // Ensure the productCategory is loaded
    });

    // Update products to set their category to 'Other' and store the original category name
    await Promise.all(
      products.map(async (product) => {
        await product.update({
          category_id: otherCategory.id,
          original_category: product.productCategory?.name || "Unknown", // Safely access the name
        });
      })
    );
  } catch (error) {
    console.error("Failed to reassign products to 'Other' category:", error);
    throw new Error("Failed to reassign products to 'Other' category");
  }
};

const getOrCreateOtherCategory = async () => {
  try {
    // Check if "Other" category exists
    let otherCategory = await ProductCategory.findOne({
      where: {
        name: "Other",
      },
    });

    // If "Other" category does not exist, create it
    if (!otherCategory) {
      otherCategory = await ProductCategory.create({
        name: "Other",
      });
    }

    return otherCategory;
  } catch (error) {
    console.error("Failed to get or create 'Other' category:", error);
    throw new Error("Failed to get or create 'Other' category");
  }
};

const getOtherCategoryId = async () => {
  try {
    const otherCategory = await getOrCreateOtherCategory();
    return otherCategory.id;
  } catch (error) {
    console.error("Failed to get 'Other' category ID:", error);
    throw new Error("Failed to get 'Other' category ID");
  }
};
