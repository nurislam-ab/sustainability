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

    // // Insert default companies
    // const companyProfiles = [
    //   {
    //     id: 1,
    //     name: "HAWE Hydraulik SE",
    //     logo: "iVBORw0KGgoAAAANSUhEUgAAAOEAA..(base64 encoded image data)...",
    //     website: "https://www.hawe.com",
    //     address: "Einsteinring 17, 85609 Aschheim/München"
    //   },
    //   {
    //     id: 2,
    //     name: "Audi AG",
    //     logo: "iVBORw0KGgoAAAANSUhEUgAAAOEAA...(base64 encoded image data for Audi)...",
    //     website: "https://www.audi.com",
    //     address: "Auto-Union-Straße 1, 85057 Ingolstadt, Germany"
    //   },
    //   {
    //     id: 3,
    //     name: "BMW AG",
    //     logo: "iVBORw0KGgoAAAANSUhEUgAAAOEAA...(base64 encoded image data for BMW)...",
    //     website: "https://www.bmw.com",
    //     address: "Petuelring 130, 80788 München, Germany"
    //   }
    // ];

    // for (const company of companyProfiles) {
    //   const [companyInstance, created] = await CompanyProfile.findOrCreate({
    //     where: { id: company.id },
    //     defaults: company
    //   });

    //   if (created) {
    //     console.log(`Inserted company: ${company.name}`);
    //   } else {
    //     console.log(`Company already exists: ${company.name}`);
    //   }
    // }
  } catch (error) {
    console.error("Unable to connect to the database:", error);
  }

  //not sure if this is necessary
  // finally {
  //   await sequelize.close();
  // }
};

syncDatabase();
