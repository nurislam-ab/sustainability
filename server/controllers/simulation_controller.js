import {
  Simulation,
  Product,
  Component,
  Material,
  ProductCategory,
} from "../models/index.js";

export const getSimulationById = async (req, res) => {
  const { id } = req.params;

  try {
    const simulation = await Simulation.findByPk(id, {
      include: [
        {
          model: Product,
          as: "product",
          include: [
            { model: ProductCategory, as: "productCategory" }
          ]
        },
        { model: Component, as: "component" },
        { model: Material, as: "material" },
      ],
    });
    if (simulation) {
      res.json(simulation);
    } else {
      res.status(404).send("Simulation not found");
    }
  } catch (err) {
    console.error("Error fetching simulation:", err);
    res.status(500).send("Server error");
  }
};

export const getSimulations = async (req, res) => {
  try {
    const simulations = await Simulation.findAll({
      include: [
        {
          model: Product,
          as: "product",
          include: [
            { model: ProductCategory, as: "productCategory" }
          ]
        },
        { model: Component, as: "component" },
        { model: Material, as: "material" },
      ],
    });
    res.json(simulations);
  } catch (err) {
    console.error("Error fetching simulations:", err);
    res.status(500).send("Server error");
  }
};

export const createSimulation = async (req, res) => {
  const { product_id, components } = req.body;

  // Log the received request body
  console.log('Received request body:', req.body);

  try {
    // Validate inputs
    if (!product_id || !components || !Array.isArray(components) || components.length === 0) {
      return res.status(400).send('Missing required fields');
    }

    // Create an array to hold the created simulations
    const createdSimulations = [];

    // Iterate over the components and create simulations for each one
    for (const component of components) {
      const { component_id, material_id, emission_level, weight, quantity } = component;

      // Validate each component's inputs
      if (!component_id || !material_id || !emission_level || !weight || !quantity) {
        return res.status(400).send('Missing required fields in component');
      }

      // Ensure material_id is a valid integer
      const materialIdInt = parseInt(material_id, 10);
      if (isNaN(materialIdInt)) {
        return res.status(400).send('Invalid material_id');
      }

      const simulation = await Simulation.create({
        product_id,
        component_id,
        material_id: materialIdInt,
        emission_level: parseFloat(emission_level),
        weight: parseFloat(weight),
        quantity: parseInt(quantity, 10),
      });

      // Log the created simulation object
      console.log('Created simulation:', simulation);

      createdSimulations.push(simulation);
    }

    res.status(201).json(createdSimulations);
  } catch (err) {
    // Log the error details
    console.error('Error creating simulation:', err);

    res.status(500).send("Server error");
  }
};

export const updateSimulation = async (req, res) => {
  const { id } = req.params;
  const { product_id, component_id, material_id, emission_level, weight, quantity } = req.body;

  try {
    const simulation = await Simulation.findByPk(id);
    if (simulation) {
      simulation.product_id = product_id;
      simulation.component_id = component_id;
      simulation.material_id = parseInt(material_id, 10);
      simulation.emission_level = parseFloat(emission_level);
      simulation.weight = parseFloat(weight);
      simulation.quantity = parseInt(quantity, 10);
      await simulation.save();
      res.json(simulation);
    } else {
      res.status(404).send("Simulation not found");
    }
  } catch (err) {
    console.error("Error updating simulation:", err);
    res.status(500).send("Server error");
  }
};

export const deleteSimulation = async (req, res) => {
  const { id } = req.params;

  try {
    const simulation = await Simulation.findByPk(id);
    if (simulation) {
      await simulation.destroy();
      res.status(204).send();
    } else {
      res.status(404).send("Simulation not found");
    }
  } catch (err) {
    console.error("Error deleting simulation:", err);
    res.status(500).send("Server error");
  }
};