// server/swaggerConfig.js
import { fileURLToPath } from "url";
import { dirname, resolve } from "path";
import swaggerJsdoc from "swagger-jsdoc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const swaggerDefinition = {
  openapi: "3.0.0",
  info: {
    title: "Telusio & MMT API",
    version: "1.0.0",
    description: "API documentation for Ecodesign project",
  },
  servers: [
    {
      url: "http://localhost:3001",
      description: "Development server",
    },
  ],
};

const options = {
  swaggerDefinition,
  apis: [resolve(__dirname, "./routes/*.js")], // Point to your route files
};

const swaggerSpec = swaggerJsdoc(options);

export default swaggerSpec;
