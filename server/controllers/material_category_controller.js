// controllers/material_category_controller.js
import MaterialCategory from '../models/MaterialCategory.js';

export const createMaterialCategory = async (req, res) => {
  try {
    const category = await MaterialCategory.create(req.body);
    res.status(201).json(category);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAllMaterialCategories = async (req, res) => {
  try {
    const categories = await MaterialCategory.findAll();
    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateMaterialCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const [updated] = await MaterialCategory.update(req.body, {
      where: { Category_ID: id },
    });
    if (updated) {
      const updatedCategory = await MaterialCategory.findOne({ where: { Category_ID: id } });
      res.json({ category: updatedCategory });
    } else {
      res.status(404).json({ message: "Material Category not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteMaterialCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await MaterialCategory.destroy({
      where: { Category_ID: id },
    });
    if (deleted) {
      res.json({ message: "Material Category deleted successfully" });
    } else {
      res.status(404).json({ message: "Material Category not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};