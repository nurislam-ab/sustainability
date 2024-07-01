import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";
import Product from "./Product.js";
import Material from "./Material.js";
import Component from "./Component.js";
import ProductCategory from "./ProductCategory.js";
import CompanyProfile from "./CompanyProfile.js";

const Simulation = sequelize.define(
  "Simulation",
  {
    name: {
      type: DataTypes.STRING,
      required: true,
      trim: true
  },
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
    company_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: CompanyProfile,
        key: 'id',
      },
    },
  },
  {
    tableName: 'Simulations',
    timestamps: true,
  }
);

export default Simulation;