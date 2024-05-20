// import MaterialCategory from "../models/MaterialCategory.js";
import { MaterialCategory } from "../models/index.js";

// Create a new material category
export const createMaterialCategory = async (req, res) => {
  const { name } = req.body;

  try {
    const newCategory = await MaterialCategory.create({ name });
    res.status(201).json(newCategory);
  } catch (err) {
    console.error("Error creating material category:", err);
    res.status(500).send("Server error");
  }
};

// Get all material categories
export const getMaterialCategories = async (req, res) => {
  try {
    const categories = await MaterialCategory.findAll();
    res.json(categories);
  } catch (err) {
    console.error("Error fetching material categories:", err);
    res.status(500).send("Server error");
  }
};

// Get a single material category by ID
export const getMaterialCategoryById = async (req, res) => {
  const { id } = req.params;

  try {
    const category = await MaterialCategory.findByPk(id);
    if (category) {
      res.json(category);
    } else {
      res.status(404).send("Material category not found");
    }
  } catch (err) {
    console.error("Error fetching material category:", err);
    res.status(500).send("Server error");
  }
};

// Update a material category
export const updateMaterialCategory = async (req, res) => {
  const { id } = req.params;
  const { name } = req.body;

  try {
    const category = await MaterialCategory.findByPk(id);
    if (category) {
      category.name = name;
      await category.save();
      res.json(category);
    } else {
      res.status(404).send("Material category not found");
    }
  } catch (err) {
    console.error("Error updating material category:", err);
    res.status(500).send("Server error");
  }
};

// Delete a material category
export const deleteMaterialCategory = async (req, res) => {
  const { id } = req.params;

  try {
    const category = await MaterialCategory.findByPk(id);
    if (category) {
      await category.destroy();
      res.sendStatus(204);
    } else {
      res.status(404).send("Material category not found");
    }
  } catch (err) {
    console.error("Error deleting material category:", err);
    res.status(500).send("Server error");
  }
};
