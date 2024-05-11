// models/MaterialCategory.js
import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const MaterialCategory = sequelize.define(
  "MaterialCategory",
  {
    Category_ID: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    Category_Name: {
      type: DataTypes.STRING(100),
      allowNull: false,
      unique: true,
    },
    Description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    tableName: "MaterialCategories",
    timestamps: false, // Assuming no need to track createdAt or updatedAt
  }
);

export default MaterialCategory;