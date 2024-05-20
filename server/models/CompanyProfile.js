import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const CompanyProfile = sequelize.define('CompanyProfile', {
  Company_ID: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  Company_Name: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  Logo: {
    type: DataTypes.BLOB,
  },
}, {
  indexes: [
    {
      unique: true,
      fields: ['Company_Name'],
    },
  ],

    // Optionen
    timestamps: false, // Deaktiviert createdAt und updatedAt Spalten
    tableName: 'CompanyProfiles' // Gibt den Tabellennamen explizit an
}
);

export default CompanyProfile;