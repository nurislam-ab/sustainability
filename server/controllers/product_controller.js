// import Product from "../models/Product.js";
// import ProductCategory from "../models/ProductCategory.js";
// import Material from "../models/Material.js";
// import Component from "../models/Component.js";
import {
  Product,
  ProductCategory,
  Material,
  Component,
} from "../models/index.js";

export const getProductById = async (req, res) => {
  const { id } = req.params;

  try {
    const product = await Product.findByPk(id, {
      include: [
        { model: ProductCategory, as: "productCategory", attributes: ["name"] },
        { model: Material, as: "productMaterial", attributes: ["name"] },
        {
          model: Component,
          as: "components",
          include: [{ model: Component, as: "children" }],
        },
      ],
    });
    if (product) {
      res.json(product);
    } else {
      res.status(404).send("Product not found");
    }
  } catch (err) {
    console.error("Error fetching product:", err);
    res.status(500).send("Server error");
  }
};

export const getProductComponents = async (req, res) => {
  const { productId } = req.params;

  try {
    const components = await Component.findAll({
      where: { product_id: productId },
      include: [
        { model: Material, as: "componentMaterial", attributes: ["name"] },
        { model: Component, as: "children" },
      ],
    });
    res.json(components);
  } catch (err) {
    console.error("Error fetching components:", err);
    res.status(500).send("Server error");
  }
};

export const createProduct = async (req, res) => {
  const {
    name,
    category_id,
    weight,
    quantity,
    total_quantity_mcf,
    is_lowest_hierarchy = false,
    material_id,
  } = req.body;
  const image = req.file ? req.file.path : null;

  try {
    const newProduct = await Product.create({
      name,
      category_id,
      weight,
      quantity,
      image,
      total_quantity_mcf,
      is_lowest_hierarchy,
      material_id,
    });
    res.status(201).json(newProduct);
  } catch (err) {
    console.error("Error creating product:", err);
    res.status(500).send("Server error");
  }
};

export const createComponent = async (req, res) => {
  const {
    product_id,
    parent_id,
    name,
    material_id,
    weight,
    quantity,
    total_quantity_mcf,
    is_lowest_hierarchy,
    level,
  } = req.body;

  try {
    const newComponent = await Component.create({
      product_id,
      parent_id,
      name,
      material_id,
      weight,
      quantity,
      total_quantity_mcf,
      is_lowest_hierarchy,
      level,
    });
    res.status(201).json(newComponent);
  } catch (err) {
    console.error("Error creating component:", err);
    res.status(500).send("Server error");
  }
};

export const updateProduct = async (req, res) => {
  const { id } = req.params;
  const {
    name,
    category_id,
    weight,
    quantity,
    total_quantity_mcf,
    is_lowest_hierarchy,
    material_id,
  } = req.body;
  const image = req.file ? req.file.path : null;

  try {
    const product = await Product.findByPk(id);
    if (product) {
      product.name = name;
      product.category_id = category_id;
      product.weight = weight;
      product.quantity = quantity;
      product.image = image || product.image;
      product.total_quantity_mcf = total_quantity_mcf;
      product.is_lowest_hierarchy = is_lowest_hierarchy;
      product.material_id = material_id;
      await product.save();
      res.json(product);
    } else {
      res.status(404).send("Product not found");
    }
  } catch (err) {
    console.error("Error updating product:", err);
    res.status(500).send("Server error");
  }
};

export const deleteProduct = async (req, res) => {
  const { id } = req.params;

  try {
    const product = await Product.findByPk(id);
    if (product) {
      await product.destroy();
      res.sendStatus(204);
    } else {
      res.status(404).send("Product not found");
    }
  } catch (err) {
    console.error("Error deleting product:", err);
    res.status(500).send("Server error");
  }
};

// Get all products
export const getProducts = async (req, res) => {
  try {
    const products = await Product.findAll({
      include: [
        { model: ProductCategory, as: "productCategory", attributes: ["name"] },
        { model: Material, as: "productMaterial", attributes: ["name"] },
      ],
    });
    res.json(products);
  } catch (err) {
    console.error("Error fetching products:", err);
    res.status(500).send("Server error");
  }
};
