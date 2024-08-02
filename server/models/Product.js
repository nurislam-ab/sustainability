import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";
import ProductCategory from "./ProductCategory.js";
import Material from "./Material.js";
import CompanyProfile from "./CompanyProfile.js";

const Product = sequelize.define(
  "Product",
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
    category_id: {
      type: DataTypes.INTEGER,
      references: {
        model: ProductCategory,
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
    image: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    is_lowest_hierarchy: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
    },
    material_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: Material,
        key: "id",
      },
    },
    company_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: CompanyProfile,
        key: "id",
      },
    },
    original_category: {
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
    tableName: "Products",
  }
);

export default Product;
