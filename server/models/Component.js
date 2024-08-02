import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";
import Product from "./Product.js";
import Material from "./Material.js";

const Component = sequelize.define(
  "Component",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    product_id: {
      type: DataTypes.INTEGER,
      references: {
        model: Product,
        key: "id",
      },
    },
    parent_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    material_id: {
      type: DataTypes.INTEGER,
      references: {
        model: Material,
        key: "id",
      },
    },
    weight: {
      type: DataTypes.FLOAT,
      allowNull: true,
    },
    total_quantity_weight: {
      type: DataTypes.FLOAT,
      allowNull: true,
    },
    quantity: {
      type: DataTypes.FLOAT,
      allowNull: true,
    },
    single_quantity_mcf: {
      type: DataTypes.FLOAT,
      allowNull: true,
    },
    mcf: {
      type: DataTypes.FLOAT,
      allowNull: true,
    },
    total_quantity_mcf: {
      type: DataTypes.FLOAT,
      allowNull: true,
    },
    is_lowest_hierarchy: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
    level: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    original_material: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    createdAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    updatedAt: {
      type: DataTypes.DATE,
      allowNull: false,
    },
  },
  {
    tableName: "Components",
  }
);

export default Component;
