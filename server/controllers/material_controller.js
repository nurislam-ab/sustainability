// server/controllers/material_controller.js
import Material from "../models/Material.js";

export const createMaterial = async (req, res) => {
  try {
    const material = await Material.create(req.body);
    res.status(201).json(material);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAllMaterials = async (req, res) => {
  try {
    const materials = await Material.findAll();
    res.json(materials);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateMaterial = async (req, res) => {
  try {
    const { id } = req.params;
    const [updated] = await Material.update(req.body, {
      where: { Material_ID: id },
    });
    if (updated) {
      const updatedMaterial = await Material.findOne({ where: { Material_ID: id } });
      res.json({ material: updatedMaterial });
    } else {
      res.status(404).json({ message: "Material not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteMaterial = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Material.destroy({
      where: { Material_ID: id },
    });
    if (deleted) {
      res.json({ message: "Material deleted successfully" });
    } else {
      res.status(404).json({ message: "Material not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};