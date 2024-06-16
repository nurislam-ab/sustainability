import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";
import Product from "./Product.js";
import Material from "./Material.js";
import Component from "./Component.js";

const Simulation = sequelize.define(
  "Simulation",
  {
    product_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: Product,
        key: "id",
      },
    },
    component_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: Component,
        key: "id",
      },
    },
    material_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: Material,
        key: "id",
      },
    },
    emission_level: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
    weight: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
    quantity: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    timestamps: true,
  }
);

// Define associations with unique aliases
Simulation.belongsTo(Product, { as: "simulationProduct", foreignKey: "product_id" });
Simulation.belongsTo(Component, { as: "simulationComponent", foreignKey: "component_id" });
Simulation.belongsTo(Material, { as: "simulationMaterial", foreignKey: "material_id" });

export default Simulation;