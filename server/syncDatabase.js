import sequelize from "./config/database.js";
import {
  Product,
  ProductCategory,
  Material,
  MaterialCategory,
  Component,
  Simulation,
  CompanyProfile,
} from "./models/index.js";

const syncDatabase = async () => {
  try {
    await sequelize.authenticate();
    console.log("Connection has been established successfully.");

    // Sync all models with the 'alter' option to apply changes safely
    await ProductCategory.sync({ alter: true });
    await MaterialCategory.sync({ alter: true });
    await Material.sync({ alter: true });
    await Product.sync({ alter: true });
    await Component.sync({ alter: true });
    await Simulation.sync({ alter: true });
    await CompanyProfile.sync({ alter: true });

    console.log("All models were synchronized successfully.");
  } catch (error) {
    console.error("Unable to connect to the database:", error);
  }
};

syncDatabase();
