import {
  Product,
  ProductCategory,
  Material,
  Component,
  Simulation,
  CompanyProfile,
} from "../models/index.js";
import { Op } from "sequelize";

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
          include: [
            { model: Component, as: "children" },
            { model: Material, as: "componentMaterial" },
          ],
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

export const createProduct = async (req, res) => {
  const {
    name,
    category_id,
    weight,
    total_quantity_weight,
    quantity,
    single_quantity_mcf,
    mcf,
    total_quantity_mcf,
    is_lowest_hierarchy = false,
    material_id,
    company_id,
  } = req.body;
  const image = req.file ? req.file.path : null;

  try {
    const newProduct = await Product.create({
      name,
      category_id,
      weight,
      total_quantity_weight,
      quantity,
      single_quantity_mcf,
      mcf,
      total_quantity_mcf,
      image,
      is_lowest_hierarchy,
      material_id,
      company_id,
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
    total_quantity_weight,
    quantity,
    single_quantity_mcf,
    mcf,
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
      total_quantity_weight,
      quantity,
      single_quantity_mcf,
      mcf,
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
    total_quantity_weight,
    single_quantity_mcf,
    mcf,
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
      product.total_quantity_weight = total_quantity_weight;
      product.single_quantity_mcf = single_quantity_mcf;
      product.mcf = mcf;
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

async function fetchHierarchy(componentIds) {
  const components = await Component.findAll({
    where: { id: componentIds },
    include: [
      {
        model: Component,
        as: "children",
        // Recursively include children
        include: [
          {
            model: Component,
            as: "children",
            include: [{ model: Material, as: "componentMaterial" }],
          },
          { model: Material, as: "componentMaterial" },
        ],
      },
      { model: Material, as: "componentMaterial" },
    ],
  });

  return components;
}

export const getProductComponents = async (req, res) => {
  const { productId } = req.params;

  try {
    // First, get top-level components
    let topLevelComponents = await Component.findAll({
      where: { product_id: productId, parent_id: null },
      include: [
        { model: Material, as: "componentMaterial" },
        { model: Component, as: "children", hierarchy: true },
      ],
    });

    // If deeper hierarchy is needed, fetch recursively
    let allComponents = await fetchHierarchy(
      topLevelComponents.map((comp) => comp.id)
    );

    res.json(allComponents);
  } catch (error) {
    console.error("Error fetching product components:", error);
    res.status(500).send({
      message: "Failed to retrieve components for the product.",
    });
  }
};

export const getComponentsGroupedByMaterials = async (req, res) => {
  const { productId } = req.params;

  try {
    // Fetch all components for a product recursively
    const components = await Component.findAll({
      where: { product_id: productId },
      include: [
        {
          model: Material,
          as: "componentMaterial",
          required: true, // Joins only components that have a material
        },
      ],
      hierarchy: true, // If using sequelize-hierarchy to manage recursive structures
    });

    // Group components by materialId
    const groupedByMaterial = components.reduce((acc, component) => {
      const materialId = component.componentMaterial.id;
      if (!acc[materialId]) {
        acc[materialId] = {
          materialName: component.componentMaterial.name,
          category_id: component.componentMaterial.category_id,
          components: [],
        };
      }
      acc[materialId].components.push({
        id: component.id,
        name: component.name,
        parent_id: component.parent_id,
        total_quantity_mcf: component.total_quantity_mcf,
      });
      return acc;
    }, {});

    res.json(groupedByMaterial);
  } catch (error) {
    console.error("Error fetching components grouped by materials:", error);
    throw error;
  }
};

export const handleSaveComponents = async (req, res) => {
  const { components } = req.body;
  const { productId } = req.params;

  try {
    // Function to save components recursively
    const saveComponent = async (component, parentId = null) => {
      const { children, ...componentData } = component;
      componentData.parent_id = parentId;
      componentData.product_id = productId;

      const [savedComponent, created] = await Component.upsert(componentData);
      const componentId = savedComponent.id;

      if (children && children.length > 0) {
        for (const child of children) {
          await saveComponent(child, componentId);
        }
      }
    };

    // Iterate over the root components
    for (const component of components) {
      await saveComponent(component);
    }

    res.status(200).send("Components saved successfully.");
  } catch (error) {
    console.error("Error saving components:", error);
    res.status(500).send("Server error");
  }
};

// Utility function to fetch components and build a tree structure
export const fetchComponentsTree = async (productId) => {
  console.log("productId from fetchComponentsTree", productId);

  try {
    // Fetch all components for the given productId
    const components = await Component.findAll({
      where: { product_id: productId },
      include: [{ model: Material, as: "componentMaterial" }],
      order: [
        ["level", "ASC"],
        ["parent_id", "ASC"],
      ],
    });

    console.log("components after fetching from the productID", components);
    // Create a map to store components by their ID
    const componentsMap = new Map();

    components.forEach((component) => {
      console.log("component", component);
      componentsMap.set(component.id, {
        ...component.dataValues,
        children: [],
      });
    });

    console.log("componentsMap before putting their children", componentsMap);

    let rootComponents = [];

    componentsMap.forEach((component) => {
      if (component.parent_id) {
        // Find the parent component and add the current component to its children
        const parentComponent = componentsMap.get(component.parent_id);
        if (parentComponent) {
          parentComponent.children.push(component);
        }
      } else {
        // If there is no parent_id, it is a root component
        rootComponents.push(component);
      }
    });

    console.log("rootComponents after putting their children", rootComponents);
    return rootComponents;
  } catch (error) {
    console.error("Error fetching components tree:", error);
    throw error;
  }
};

export const deleteProductAndComponents = async (productId) => {
  try {
    // Fetch or create the "Other" company
    const [otherCompany] = await CompanyProfile.findOrCreate({
      where: { name: "Other" },
      defaults: {
        logo: null,
        website: "https://test.com",
        address: "N/A",
      },
    });

    // Fetch or create the "Deleted Product" entry
    const [deletedProduct] = await Product.findOrCreate({
      where: { name: "Deleted Product" },
      defaults: {
        category_id: null,
        weight: 0,
        total_quantity_weight: 0,
        quantity: 0,
        single_quantity_mcf: 0,
        mcf: 0,
        total_quantity_mcf: 0,
        image: null,
        is_lowest_hierarchy: false,
        material_id: null,
        company_id: otherCompany.id,
        original_category: null,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    });

    // Fetch all components for the given productId
    const components = await Component.findAll({
      where: { product_id: productId },
    });

    // Delete components recursively
    await deleteComponentsRecursively(components);

    // Fetch all simulations related to the productId
    const simulations = await Simulation.findAll({
      where: { product_id: productId },
      include: [{ model: Product, as: "product" }],
    });

    // Update simulations to set the original_product and remove the product_id
    await Promise.all(
      simulations.map(async (simulation) => {
        await simulation.update({
          original_product: simulation.product
            ? simulation.product.name
            : "Unknown", // Assuming you have a product relationship in Simulation model
          product_id: deletedProduct.id,
        });
      })
    );

    // Delete the product
    await Product.destroy({ where: { id: productId } });

    return "Product and its components deleted successfully.";
  } catch (error) {
    console.error("Error deleting product and components:", error);
    throw new Error("Server error");
  }
};

export const bulkDeleteProducts = async (req, res) => {
  const productIds = req.body.ids;

  try {
    // Fetch or create the "Other" company
    const [otherCompany] = await CompanyProfile.findOrCreate({
      where: { name: "Other" },
      defaults: {
        logo: null,
        website: "https://test.com",
        address: "N/A",
      },
    });

    // Fetch or create the "Deleted Product" entry
    const [deletedProduct] = await Product.findOrCreate({
      where: { name: "Deleted Product" },
      defaults: {
        category_id: null,
        weight: 0,
        total_quantity_weight: 0,
        quantity: 0,
        single_quantity_mcf: 0,
        mcf: 0,
        total_quantity_mcf: 0,
        image: null,
        is_lowest_hierarchy: false,
        material_id: null,
        company_id: otherCompany.id,
        original_category: null,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    });

    // Fetch all products to get their names
    const products = await Product.findAll({
      where: { id: { [Op.in]: productIds } },
    });

    // Create a map of productId to productName for easy lookup
    const productIdToNameMap = products.reduce((map, product) => {
      map[product.id] = product.name;
      return map;
    }, {});

    // Fetch all simulations related to the given productIds
    const simulations = await Simulation.findAll({
      where: { product_id: { [Op.in]: productIds } },
      include: [{ model: Product, as: "product" }],
    });

    // Update simulations to set their original_product to the product name
    await Promise.all(
      simulations.map(async (simulation) => {
        await simulation.update({
          original_product: simulation.product
            ? simulation.product.name
            : "Unknown",
          product_id: deletedProduct.id,
        });
      })
    );

    // Fetch all components for the given productIds
    const components = await Component.findAll({
      where: { product_id: { [Op.in]: productIds } },
    });

    // Delete components recursively
    await deleteComponentsRecursively(components);

    // Delete the products
    await Product.destroy({ where: { id: { [Op.in]: productIds } } });

    res
      .status(200)
      .json({ message: "Products and their components deleted successfully." });
  } catch (error) {
    console.error("Error deleting products and components:", error);
    res.status(500).json({ error: "Server error" });
  }
};

const deleteComponentsRecursively = async (components) => {
  for (const component of components) {
    // Fetch child components
    const childComponents = await Component.findAll({
      where: { parent_id: component.id },
    });

    // Delete child components recursively
    if (childComponents && childComponents.length > 0) {
      await deleteComponentsRecursively(childComponents);
    }

    // Delete the component
    await Component.destroy({ where: { id: component.id } });
  }
};
