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

// export const getProductComponents = async (req, res) => {
//   const { productId } = req.params;

//   try {
//     const components = await Component.findAll({
//       where: { product_id: productId },
//       include: [
//         { model: Material, as: "componentMaterial", attributes: ["name"] },
//         { model: Component, as: "children", hierarchy: true },
//       ],
//     });
//     res.json(components);
//   } catch (err) {
//     console.error("Error fetching components:", err);
//     res.status(500).send("Server error");
//   }
// };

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

// export const getProductMaterials = async (req, res) => {
//   const { productId } = req.params;

//   try {
//     const productWithMaterials = await Product.findByPk(productId, {
//       include: {
//         model: Component,
//         as: "components", // Make sure the alias matches what you've defined in your associations
//         include: {
//           model: Material,
//           as: "componentMaterial", // Again, ensure this matches your alias in associations
//         },
//       },
//     });

//     if (!productWithMaterials) {
//       return { error: "Product not found" };
//     }

//     // Extracting materials from the components
//     const materials = productWithMaterials.components.map((component) => {
//       return component.material; // Assuming each component has one material associated
//     });

//     res.json(materials);
//   } catch (error) {
//     console.error("Error fetching materials:", error);
//     res.status(500).send({
//       message: "Failed to retrieve materials for the product.",
//     });
//   }
// };

// export const getComponentsGroupedByMaterial = async (req, res) => {
//   const { productId } = req.params;

//   try {
//     const productComponents = await Component.findAll({
//       where: { product_id: productId },
//       include: [{ model: Material, as: "componentMaterial" }],
//     });

//     const groupedByMaterial = productComponents.reduce((acc, component) => {
//       // Using the material name or ID as the key
//       const key = component.componentMaterial.id; // or component.Material.name if you prefer
//       if (!acc[key]) {
//         acc[key] = {
//           material: component.Material,
//           components: [],
//         };
//       }
//       acc[key].components.push(component);
//       return acc;
//     }, {});

//     res.json(groupedByMaterial);
//   } catch (error) {
//     console.error("Error fetching components grouped by materials:", error);
//     throw new Error("Failed to retrieve components due to a server error.");
//   }
// };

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
