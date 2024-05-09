// controllers/productComponentsController.js
import ProductComponents from "../models/ProductComponents.js";

export const createProductComponent = async (req, res) => {
  try {
    const {
      parent_id,
      level,
      product_name,
      quantity,
      weight,
      material_id,
      total_quantity_mcf,
      is_lowest_hierarchy,
      image,
      productCategory_id,
    } = req.body;
    const newProductComponent = await ProductComponents.create({
      parent_id,
      level,
      product_name,
      quantity,
      weight,
      material_id,
      total_quantity_mcf,
      is_lowest_hierarchy,
      image,
      productCategory_id,
    });
    res.status(201).json(newProductComponent);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAllProductComponents = async (req, res) => {
  try {
    const productComponents = await ProductComponents.findAll();
    res.json(productComponents);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateProductComponent = async (req, res) => {
  try {
    const { id } = req.params;
    const updatedData = req.body;
    const component = await ProductComponents.findByPk(id);
    if (component) {
      await component.update(updatedData);
      res.json({
        message: "Product Component updated successfully",
        component,
      });
    } else {
      res.status(404).json({ message: "Product Component not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteProductComponent = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await ProductComponents.destroy({
      where: { id },
    });
    if (deleted) {
      res.json({ message: "Product Component deleted successfully" });
    } else {
      res.status(404).json({ message: "Product Component not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
