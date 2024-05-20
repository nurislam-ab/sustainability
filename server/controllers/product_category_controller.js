// import ProductCategory from "../models/ProductCategory.js";
import { ProductCategory } from "../models/index.js";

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
