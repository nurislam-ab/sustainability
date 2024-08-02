import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";
import MaterialCategory from "./MaterialCategory.js";
import Supplier from "./Supplier.js";

const Material = sequelize.define(
  "Material",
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
    factor_value: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
    category_id: {
      type: DataTypes.INTEGER,
      references: {
        model: MaterialCategory,
        key: "id",
      },
    },
    supplier_id: {
      type: DataTypes.INTEGER,
      references: {
        model: Supplier,
        key: "id",
      },
    },
    original_supplier: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    original_category: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  {
    tableName: "Materials",
    timestamps: true,
  }
);
export default Material;
