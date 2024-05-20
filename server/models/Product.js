import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";
import ProductCategory from "./ProductCategory.js";
import Material from "./Material.js";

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
    quantity: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    image: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    total_quantity_mcf: {
      type: DataTypes.INTEGER,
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

// Product.belongsTo(ProductCategory, {
//   foreignKey: "category_id",
//   as: "productCategory",
// });
// Product.belongsTo(Material, {
//   foreignKey: "material_id",
//   as: "productMaterial",
// });

export default Product;
