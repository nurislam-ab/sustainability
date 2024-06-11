import { Component, Product, Material } from "../models/index.js";

// Create a new component
export const createComponent = async (req, res) => {
  const {
    name,
    level,
    product_id,
    parent_id,
    weight,
    quantity,
    total_quantity_mcf,
    is_lowest_hierarchy = 0,
    material_id,
    total_quantity_weight,
    single_quantity_mcf,
    mcf,
  } = req.body;

  if (is_lowest_hierarchy && !material_id) {
    return res
      .status(400)
      .send("Material ID is required when Is Lowest Hierarchy is true");
  }

  try {
    const newComponent = await Component.create({
      name,
      level,
      product_id,
      parent_id,
      weight,
      quantity,
      total_quantity_mcf,
      is_lowest_hierarchy: is_lowest_hierarchy ? 1 : 0,
      material_id,
      total_quantity_weight,
      single_quantity_mcf,
      mcf,
    });
    res.status(201).json(newComponent);
  } catch (err) {
    console.error("Error creating component:", err);
    res.status(500).send("Server error");
  }
};

// Get all components
export const getComponents = async (req, res) => {
  try {
    const components = await Component.findAll({
      include: [
        { model: Product, as: "product", attributes: ["name"] },
        { model: Material, as: "componentMaterial" },
      ],
    });
    res.json(components);
  } catch (err) {
    console.error("Error fetching components:", err);
    res.status(500).send("Server error");
  }
};

// Get a single component by ID
export const getComponentById = async (req, res) => {
  const { id } = req.params;

  try {
    const component = await Component.findByPk(id, {
      include: [
        { model: Product, as: "product", attributes: ["name"] },
        { model: Material, as: "componentMaterial", attributes: ["name"] },
      ],
    });
    if (component) {
      res.json(component);
    } else {
      res.status(404).send("Component not found");
    }
  } catch (err) {
    console.error("Error fetching component:", err);
    res.status(500).send("Server error");
  }
};

// Update a component
export const updateComponent = async (req, res) => {
  const { id } = req.params;
  const {
    name,
    level,
    product_id,
    parent_id,
    weight,
    quantity,
    total_quantity_mcf,
    is_lowest_hierarchy,
    material_id,
    total_quantity_weight,
    single_quantity_mcf,
    mcf,
  } = req.body;

  if (is_lowest_hierarchy && !material_id) {
    return res
      .status(400)
      .send("Material ID is required when Is Lowest Hierarchy is true");
  }

  try {
    const component = await Component.findByPk(id);
    if (component) {
      component.name = name;
      component.level = level;
      component.product_id = product_id;
      component.parent_id = parent_id;
      component.weight = weight;
      component.quantity = quantity;
      component.total_quantity_mcf = total_quantity_mcf;
      component.is_lowest_hierarchy = is_lowest_hierarchy;
      component.material_id = material_id;
      component.total_quantity_weight = total_quantity_weight;
      component.single_quantity_mcf = single_quantity_mcf;
      component.mcf = mcf;

      await component.save();
      res.json(component);
    } else {
      res.status(404).send("Component not found");
    }
  } catch (err) {
    console.error("Error updating component:", err);
    res.status(500).send("Server error");
  }
};

// Delete a component
export const deleteComponent = async (req, res) => {
  const { id } = req.params;

  try {
    const component = await Component.findByPk(id);
    if (component) {
      await component.destroy();
      res.sendStatus(204);
    } else {
      res.status(404).send("Component not found");
    }
  } catch (err) {
    console.error("Error deleting component:", err);
    res.status(500).send("Server error");
  }
};

// Get children of a component
export const getChildren = async (req, res) => {
  const { parentId } = req.params;

  try {
    const children = await Component.findAll({
      where: { parent_id: parentId },
      include: [
        { model: Material, as: "componentMaterial", attributes: ["name"] },
      ],
    });
    res.json(children);
  } catch (err) {
    console.error("Error fetching children components:", err);
    res.status(500).send("Server error");
  }
};

// Save components recursively
export const saveComponents = async (components, productId) => {
  try {
    // Sort components by their level in ascending order
    components.sort((a, b) => a.level - b.level);

    const saveComponent = async (component) => {
      if (component.id < 0) {
        // Handle saving of new components
        const savedComponent = await Component.create(component);
        component.id = savedComponent.id;
      } else {
        await Component.update(component, {
          where: { id: component.id },
        });
      }

      // Save child components recursively
      if (component.children && component.children.length > 0) {
        for (const child of component.children) {
          child.parent_id = component.id;
          await saveComponent(child);
        }
      }
    };

    // Save all top-level components
    for (const component of components) {
      await saveComponent(component);
    }
  } catch (error) {
    console.error("Error saving components:", error);
    throw error;
  }
};

export const handleSaveComponents = async (req, res) => {
  const { components } = req.body;
  const { productId } = req.params;

  try {
    await saveComponents(components, productId);
    res.status(200).send("Components saved successfully");
  } catch (error) {
    res.status(500).send("Server error");
  }
};
