import { Sequelize, DataTypes } from "sequelize";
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
      unique: true, // Ensure unique constraint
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
    timestamps: true,
    tableName: "Companies",
  }
);

async function manageIndexes() {
  try {
    // Sync the model to ensure the table structure
    await CompanyProfile.sync();

    // Check existing indexes
    const [indexes] = await sequelize.query("SHOW INDEX FROM Companies;");

    // Drop unnecessary indexes
    for (const index of indexes) {
      if (index.Key_name !== "PRIMARY" && index.Key_name !== "name") {
        await sequelize.query(`DROP INDEX ${index.Key_name} ON Companies;`);
      }
    }

    // Re-apply unique constraint on the name column if needed
    await sequelize.query("ALTER TABLE Companies ADD UNIQUE (name);");
  } catch (error) {
    console.error("Failed to manage indexes:", error);
  }
}

manageIndexes();

export default CompanyProfile;
