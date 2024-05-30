// database.js
import { Sequelize } from "sequelize";
import dotenv from "dotenv";

dotenv.config(); // Load environment variables
// console.log(process.env);
console.log({
  database: process.env.DB_NAME,
  username: process.env.DB_USER,
  password: process.env.DB_PASS,
});

// Setting up the database connection
// check your environment variables for the correct values and the variables have the same name
const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASS,
  {
    host: process.env.DB_HOST,
    dialect: "mariadb",
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000,
    },
    logging: true, // Set true for detailed logging
  }
);

// const Hierarchy = initHierarchy(sequelize);

export default sequelize;
