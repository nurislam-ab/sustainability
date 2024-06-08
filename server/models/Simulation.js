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
  },
  {
    timestamps: true,
  }
);

export default Simulation;
