// server/models/Material.js
import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const Material = sequelize.define(
  "Material",
  {
    Material_ID: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    Material_Name: {
      type: DataTypes.STRING(100),
      allowNull: false,
      unique: true,
    },
    Description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    // Add other fields as necessary
  },
  {
    tableName: "Materials",
    timestamps: false, // Assuming no need to track createdAt or updatedAt
  }
);

export default Material;