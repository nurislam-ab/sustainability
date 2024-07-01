import { Sequelize } from "sequelize";
import dotenv from "dotenv";

dotenv.config(); // Load environment variables

let sequelize;

// Check if running in production and the JAWSDB_MARIA_URL variable exists
if (process.env.JAWSDB_MARIA_URL) {
  // Use the Heroku database URL
  sequelize = new Sequelize(process.env.JAWSDB_MARIA_URL, {
    dialect: "mariadb",
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000,
    },
    logging: false, // Set to false for production
  });
} else {
  // Use local environment variables for development
  sequelize = new Sequelize(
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
      logging: true, // Set to true for detailed logging in development
    }
  );
}

export default sequelize;
