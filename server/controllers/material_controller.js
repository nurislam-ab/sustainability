import {
  Material,
  MaterialCategory,
  Supplier,
  Component,
} from "../models/index.js";
import { Op } from "sequelize";

// Create a new material
export const createMaterial = async (req, res) => {
  const { name, factor_value, category_id, supplier_id } = req.body;

  try {
    const newMaterial = await Material.create({
      name,
      factor_value,
      category_id,
      supplier_id,
    });
    res.status(201).json(newMaterial);
  } catch (err) {
    console.error("Error creating material:", err);
    res.status(500).send("Server error");
  }
};

// Get all materials
export const getMaterials = async (req, res) => {
  try {
    const materials = await Material.findAll({
      include: [
        {
          model: MaterialCategory,
          as: "materialCategory",
        },
        {
          model: Supplier,
          as: "supplier",
        },
      ],
    });
    res.json(materials);
  } catch (err) {
    console.error("Error fetching materials:", err);
    res.status(500).send("Server error");
  }
};

// Get a single material by ID
export const getMaterialById = async (req, res) => {
  const { id } = req.params;

  try {
    const material = await Material.findByPk(id, {
      include: [
        {
          model: MaterialCategory,
          as: "materialCategory",
        },
        {
          model: Supplier,
          as: "supplier",
        },
      ],
    });
    if (material) {
      res.json(material);
    } else {
      res.status(404).send("Material not found");
    }
  } catch (err) {
    console.error("Error fetching material:", err);
    res.status(500).send("Server error");
  }
};

// Update a material
export const updateMaterial = async (req, res) => {
  const { id } = req.params;
  const { name, factor_value, category_id, supplier_id } = req.body;

  try {
    const material = await Material.findByPk(id);
    if (material) {
      material.name = name;
      material.category_id = category_id;
      material.factor_value = factor_value;
      material.supplier_id = supplier_id;
      await material.save();
      res.json(material);
    } else {
      res.status(404).send("Material not found");
    }
  } catch (err) {
    console.error("Error updating material:", err);
    res.status(500).send("Server error");
  }
};

// Delete a material
export const deleteMaterial = async (req, res) => {
  const { id } = req.params;

  try {
    const material = await Material.findByPk(id);
    if (material) {
      await material.destroy();
      res.sendStatus(204);
    } else {
      res.status(404).send("Material not found");
    }
  } catch (err) {
    console.error("Error deleting material:", err);
    res.status(500).send("Server error");
  }
};

export const bulkDeleteMaterials = async (req, res) => {
  const materialIds = req.body.ids;

  try {
    // Get the "Other" material ID to exclude it from deletion
    const otherMaterialId = await getOtherMaterialId();

    // Filter out the "Other" material ID from the list of IDs to delete
    const filteredMaterialIds = materialIds.filter(
      (id) => id !== otherMaterialId
    );

    // Reassign components to a placeholder or null
    await reassignComponentsToPlaceholder(filteredMaterialIds);

    // Delete materials, excluding the "Other" material
    const deleteResult = await Material.destroy({
      where: {
        id: {
          [Op.in]: filteredMaterialIds,
        },
      },
    });

    res
      .status(200)
      .json({ message: "Materials deleted successfully", deleteResult });
  } catch (error) {
    console.error("Failed to delete materials:", error);
    res.status(500).json({ error: "Failed to delete materials" });
  }
};

const reassignComponentsToPlaceholder = async (materialIds) => {
  try {
    const otherMaterial = await getOrCreateOtherMaterial();

    // Find all components related to the materials to be deleted where is_lowest_hierarchy is true
    const components = await Component.findAll({
      where: {
        material_id: {
          [Op.in]: materialIds,
        },
        is_lowest_hierarchy: true,
      },
      include: [{ model: Material, as: "componentMaterial" }], // Ensure the material is loaded
    });

    // Update components to set their material to 'Other'
    await Promise.all(
      components.map(async (component) => {
        await component.update({
          material_id: otherMaterial.id,
          original_material: component.material?.name || "Unknown", // Save the original material name
        });
      })
    );
  } catch (error) {
    console.error("Failed to reassign components to 'Other' material:", error);
    throw new Error("Failed to reassign components to 'Other' material");
  }
};

const getOrCreateOtherMaterial = async () => {
  try {
    // Check if "Other" material exists
    let otherMaterial = await Material.findOne({
      where: {
        name: "Other",
      },
    });

    // If "Other" material does not exist, create it
    if (!otherMaterial) {
      otherMaterial = await Material.create({
        name: "Other",
        factor_value: 0,
        // Add any other necessary fields here
      });
    }

    return otherMaterial;
  } catch (error) {
    console.error("Failed to get or create 'Other' material:", error);
    throw new Error("Failed to get or create 'Other' material");
  }
};

const getOtherMaterialId = async () => {
  try {
    const otherMaterial = await getOrCreateOtherMaterial();
    return otherMaterial.id;
  } catch (error) {
    console.error("Failed to get 'Other' material ID:", error);
    throw new Error("Failed to get 'Other' material ID");
  }
};
