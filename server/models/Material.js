import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";
import MaterialCategory from "./MaterialCategory.js";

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
  },
  {
    tableName: "Materials",
    timestamps: false,
  }
);

// Material.belongsTo(MaterialCategory, {
//   foreignKey: "category_id",
//   as: "category",
// });

export default Material;
