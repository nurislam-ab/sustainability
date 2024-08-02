import { Material, MaterialCategory } from "../models/index.js";
import { Op } from "sequelize";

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

export const bulkDeleteMaterialCategories = async (req, res) => {
  const categoryIds = req.body.ids;

  try {
    // Reassign materials to "Other" category
    await reassignMaterialsToOtherCategory(categoryIds);

    // Delete material categories, excluding the "Other" category
    // const deleteResult = await MaterialCategory.destroy({
    //   where: {
    //     id: {
    //       [Op.in]: categoryIds,
    //       [Op.ne]: await getOtherCategoryId(), // Exclude "Other" category from deletion
    //     },
    //   },
    // });

    // Delete suppliers
    await MaterialCategory.destroy({
      where: {
        id: {
          [Op.in]: categoryIds,
          [Op.ne]: await getOtherCategoryId(), // Exclude "Other" category from deletion
        },
      },
    });

    res.status(200).json({
      message: "Material categories deleted successfully",
    });
  } catch (error) {
    console.error("Failed to delete material categories:", error);
    res.status(500).json({ error: "Failed to delete material categories" });
  }
};

const reassignMaterialsToOtherCategory = async (categoryIds) => {
  try {
    const otherCategory = await getOrCreateOtherCategory();

    // Find all materials related to the categories to be deleted
    const materials = await Material.findAll({
      where: {
        category_id: {
          [Op.in]: categoryIds,
        },
      },
      include: [{ model: MaterialCategory, as: "materialCategory" }], // Ensure the materialCategory is loaded
    });

    // Update materials to set their category to 'Other' and store the original category name
    await Promise.all(
      materials.map(async (material) => {
        await material.update({
          category_id: otherCategory.id,
          original_category: material.materialCategory?.name || "Unknown",
        });
      })
    );
  } catch (error) {
    console.error("Failed to reassign materials to 'Other' category:", error);
    throw new Error("Failed to reassign materials to 'Other' category");
  }
};

const getOrCreateOtherCategory = async () => {
  try {
    // Check if "Other" category exists
    let otherCategory = await MaterialCategory.findOne({
      where: {
        name: "Other",
      },
    });

    // If "Other" category does not exist, create it
    if (!otherCategory) {
      otherCategory = await MaterialCategory.create({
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
