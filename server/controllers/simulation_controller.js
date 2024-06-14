import {
  Simulation,
  Product,
  Component,
  Material,
} from "../models/index.js";

export const getSimulationById = async (req, res) => {
  const { id } = req.params;

  try {
    const simulation = await Simulation.findByPk(id, {
      include: [
        { model: Product, as: "product" },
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
}

export const getSimulations = async (req, res) => {
  try {
    const simulations = await Simulation.findAll({
      include: [
        { model: Product, as: "product" },
        { model: Component, as: "component" },
        { model: Material, as: "material" },
      ],
    });
    res.json(simulations);
  } catch (err) {
    console.error("Error fetching simulations:", err);
    res.status(500).send("Server error");
  }
}

export const createSimulation = async (req, res) => {
  const {
    product_id,
    component_id,
    material_id,
    emission_level,
    weight,
    quantity,
  } = req.body;

  try {
    const simulation = await Simulation.create({
      product_id,
      component_id,
      material_id,
      emission_level,
      weight,
      quantity,
    });
    res.status(201).json(simulation);
  } catch (err) {
    console.error("Error creating simulation:", err);
    res.status(500).send("Server error");
  }
}

export const updateSimulation = async (req, res) => {
  const { id } = req.params;
  const {
    product_id,
    component_id,
    material_id,
    emission_level,
    weight,
    quantity,
  } = req.body;

  try {
    const simulation = await Simulation.findByPk(id);
    if (simulation) {
      simulation.product_id = product_id;
      simulation.component_id = component_id;
      simulation.material_id = material_id;
      simulation.emission_level = emission_level;
      simulation.weight = weight;
      simulation.quantity = quantity;
      await simulation.save();
      res.json(simulation);
    } else {
      res.status(404).send("Simulation not found");
    }
  } catch (err) {
    console.error("Error updating simulation:", err);
    res.status(500).send("Server error");
  }
}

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
}