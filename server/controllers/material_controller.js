import { Material, MaterialCategory, Supplier } from "../models/index.js";

// Create a new material
export const createMaterial = async (req, res) => {
  const { name, factor_value, category_id } = req.body;

  try {
    const newMaterial = await Material.create({
      name,
      factor_value,
      category_id,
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
