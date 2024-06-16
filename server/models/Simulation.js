import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";
import Product from "./Product.js";
import Material from "./Material.js";
import Component from "./Component.js";
import ProductCategory from "./ProductCategory.js";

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
    category_id: {
      type: DataTypes.INTEGER,
      references: {
        model: ProductCategory,
        key: "id",
      },
    },
  },
  {
    timestamps: true,
  }
);

// Define associations
Simulation.belongsTo(Product, { foreignKey: "product_id" });
Simulation.belongsTo(Component, { foreignKey: "component_id" });
Simulation.belongsTo(Material, { foreignKey: "material_id" });
Simulation.belongsTo(ProductCategory, { foreignKey: "category_id", as: "category" });

export default Simulation;