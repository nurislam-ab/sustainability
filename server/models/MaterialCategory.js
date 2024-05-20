import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const MaterialCategory = sequelize.define(
  "MaterialCategory",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    tableName: "MaterialCategories",
    timestamps: false,
  }
);

export default MaterialCategory;
