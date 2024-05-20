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
    quantity: {
      type: DataTypes.INTEGER,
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
    level: {
      type: DataTypes.INTEGER,
      allowNull: false,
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

// Component.belongsTo(Product, { foreignKey: "product_id", as: "product" });
// Component.belongsTo(Material, {
//   foreignKey: "material_id",
//   as: "componentMaterial",
// });
// Component.belongsTo(Component, { foreignKey: "parent_id", as: "parent" });
// Component.hasMany(Component, { foreignKey: "parent_id", as: "children" });

export default Component;
