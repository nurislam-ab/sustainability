import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const ProductCategory = sequelize.define(
  "ProductCategory",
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
    tableName: "ProductCategories",
    timestamps: false,
  }
);

export default ProductCategory;
