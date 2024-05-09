// models/ProductComponents.js
import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const ProductComponents = sequelize.define(
  "ProductComponents",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    parent_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: "ProductComponents", // This is a reference to another model
        key: "id", // This is the column name of the referenced model
      },
    },
    level: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    product_name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    quantity: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    weight: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
    },
    material_id: {
      type: DataTypes.INTEGER,
      allowNull: true, // nullable since only lowest hierarchy components will have materials
    },
    total_quantity_mcf: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
    is_lowest_hierarchy: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
    },
    image: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    productCategory_id: {
      type: DataTypes.INTEGER,
      allowNull: true, // nullable as only applicable to level 1 products
    },
  },
  {
    tableName: "ProductComponents",
    timestamps: false, // Assuming no need to track createdAt or updatedAt
  }
);

export default ProductComponents;
