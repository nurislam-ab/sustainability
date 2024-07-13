//CompanyProfile.js
import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const CompanyProfile = sequelize.define(
  "CompanyProfile",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    logo: {
      type: DataTypes.BLOB,
      allowNull: true,
    },
    website: {
      type: DataTypes.STRING(2048), // Length can be adjusted based on expected URL length
      allowNull: true,
      validate: {
        isUrl: true, // This validation checks if the value is a valid URL
      },
    },
    address: {
      type: DataTypes.STRING,
      allowNull: true, // Assuming the address is optional
    },
  },
  {
    indexes: [
      {
        unique: true,
        fields: ["name"],
      },
    ],

    // Optionen
    timestamps: false, // Deaktiviert createdAt und updatedAt Spalten
    tableName: "Companies", // Gibt den Tabellennamen explizit an
  }
);

export default CompanyProfile;
