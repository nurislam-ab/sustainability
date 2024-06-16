// // Import necessary modules
// import express from "express";
// import dotenv from "dotenv";
// import path from "path";
// import { fileURLToPath } from "url";
// import cors from "cors";
// import sequelize from "./config/database.js";
// import router from "./routes/index.js"; // an index.js in routes directory that imports all route files
// import swaggerUi from "swagger-ui-express";
// import swaggerSpec from "./swaggerConfig.js";
// import productRoutes from "./routes/productRoutes.js";
// import componentRoutes from "./routes/componentRoutes.js";
// import materialRoutes from "./routes/materialRoutes.js";

// import pdfRoute from './routes/pdfRoute.js';

// // Load environment variables
// dotenv.config();

// // Initialize Express app
// const app = express();

// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);
// // Serve static files from the uploads folder
// app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// app.use("/api/products", productRoutes);
// app.use("/api/components", componentRoutes);
// app.use("/api/materials", materialRoutes);
// // Swagger setup
// app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// app.use('/api', pdfRoute);

// // Set the port
// const PORT = process.env.PORT || 3001;

// // Apply middleware
// app.use(cors()); // Enables CORS
// app.use(express.json()); // Parses incoming JSON requests and puts the parsed data in req.body

// // Initialize database
// sequelize
//   .sync({ alter: true }) // Use { alter: true } to update the schema in a non-destructive way
//   .then(() => {
//     console.log("Database connected and synced");
//     // Start the server only if the database is connected and synced
//     app.listen(PORT, () => {
//       console.log(`Server running on port ${PORT}`);
//     });
//   })
//   .catch((err) => {
//     console.error("Failed to sync database: ", err);
//   });

// // Setup routes
// app.use("/api", router); // This assumes all endpoints are prefixed with /api

// // Basic route for testing server is working
// app.get("/", (req, res) => {
//   res.send("Hello World! Basic route ist working fine.");
// });

// // Error handling middleware
// app.use((err, req, res, next) => {
//   console.error(err.stack);
//   res.status(500).send("Something broke!");
// });

// Import necessary modules
// import express from "express";
// import dotenv from "dotenv";
// import path from "path";
// import { fileURLToPath } from "url";
// import cors from "cors";
// import sequelize from "./config/database.js";
// import router from "./routes/index.js"; // an index.js in routes directory that imports all route files
// import swaggerUi from "swagger-ui-express";
// import swaggerSpec from "./swaggerConfig.js";
// import productRoutes from "./routes/productRoutes.js";
// import componentRoutes from "./routes/componentRoutes.js";
// import materialRoutes from "./routes/materialRoutes.js";
// import pdfRoute from "./routes/pdfRoute.js"; // Import the new PDF route

// // Load environment variables
// dotenv.config();

// // Initialize Express app
// const app = express();

// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);
// // Serve static files from the uploads folder
// app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// app.use("/api/products", productRoutes);
// app.use("/api/components", componentRoutes);
// app.use("/api/materials", materialRoutes);
// // Use the PDF route
// app.use("/api", pdfRoute); // Add this line to use the new PDF route
// // Swagger setup
// app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// // Set the port
// const PORT = process.env.PORT || 3001;

// // Apply middleware
// app.use(cors()); // Enables CORS
// app.use(express.json()); // Parses incoming JSON requests and puts the parsed data in req.body

// // Initialize database
// sequelize
//   .sync({ alter: true }) // Use { alter: true } to update the schema in a non-destructive way
//   .then(() => {
//     console.log("Database connected and synced");
//     // Start the server only if the database is connected and synced
//     app.listen(PORT, () => {
//       console.log(`Server running on port ${PORT}`);
//     });
//   })
//   .catch((err) => {
//     console.error("Failed to sync database: ", err);
//   });

// // Setup routes
// app.use("/api", router); // This assumes all endpoints are prefixed with /api

// // Basic route for testing server is working
// app.get("/", (req, res) => {
//   res.send("Hello World! Basic route ist working fine.");
// });

// // Error handling middleware
// app.use((err, req, res, next) => {
//   console.error(err.stack);
//   res.status(500).send("Something broke!");
// });


// import express from 'express';
// import dotenv from 'dotenv';
// import path from 'path';
// import { fileURLToPath } from 'url';
// import cors from 'cors';
// import sequelize from './config/database.js';
// import router from './routes/index.js'; // an index.js in routes directory that imports all route files
// import swaggerUi from 'swagger-ui-express';
// import swaggerSpec from './swaggerConfig.js';
// import productRoutes from './routes/productRoutes.js';
// import componentRoutes from './routes/componentRoutes.js';
// import materialRoutes from './routes/materialRoutes.js';
// import pdfRoute from './routes/pdfRoute.js'; // Import the new PDF route

// dotenv.config();

// const app = express();

// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);

// app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
// app.use('/api/products', productRoutes);
// app.use('/api/components', componentRoutes);
// app.use('/api/materials', materialRoutes);
// app.use('/api', pdfRoute); // Add this line to use the new PDF route
// app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// const PORT = process.env.PORT || 3001;

// app.use(cors());
// app.use(express.json());

// sequelize
//   .sync({ alter: true })
//   .then(() => {
//     console.log('Database connected and synced');
//     app.listen(PORT, () => {
//       console.log(`Server running on port ${PORT}`);
//     });
//   })
//   .catch((err) => {
//     console.error('Failed to sync database: ', err);
//   });

// app.use('/api', router);

// app.get('/', (req, res) => {
//   res.send('Hello World! Basic route is working fine.');
// });

// app.use((err, req, res, next) => {
//   console.error(err.stack);
//   res.status(500).send('Something broke!');
// });


import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import cors from 'cors';
import sequelize from './config/database.js';
import router from './routes/index.js'; // an index.js in routes directory that imports all route files
import swaggerUi from 'swagger-ui-express';
import swaggerSpec from './swaggerConfig.js';
import productRoutes from './routes/productRoutes.js';
import componentRoutes from './routes/componentRoutes.js';
import materialRoutes from './routes/materialRoutes.js';
//import pdfRoute from './routes/pdfRoute.js'; // Import the new PDF route

dotenv.config();




const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use('/api/products', productRoutes);
app.use('/api/components', componentRoutes);
app.use('/api/materials', materialRoutes);
//app.use('/api', pdfRoute); // Add this line to use the new PDF route
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

sequelize
  .sync({ alter: true })
  .then(() => {
    console.log('Database connected and synced');
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Failed to sync database: ', err);
  });

app.use('/api', router);

// Basic route for testing server is working
// app.get("/", (req, res) => {
//   res.send("Hello World! Basic route ist working fine.");
// });

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Something broke!');
});





// Route to generate PDF
app.get('/generate-pdf', async (req, res) => {
  try {
    // Launch a headless browser
    //const browser = await puppeteer.launch();
    const browser = await puppeteer.launch({
      headless: true,
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
      ],
    });
    
    const page = await browser.newPage();

    // Navigate to the page you want to convert to PDF
    // Assuming you want to render a React page served at a specific route
    await page.goto('http://localhost:3000/page-to-print', {
      waitUntil: 'networkidle2',
    });

    // Generate the PDF
    const pdfBuffer = await page.pdf({
      format: 'A4',
      printBackground: true,
    });

    // Close the browser
    await browser.close();

    // Set the response headers to download the PDF
    res.set({
      'Content-Type': 'application/pdf',
      'Content-Disposition': 'attachment; filename="report.pdf"',
    });

    // Send the PDF buffer to the client
    res.send(pdfBuffer);
  } catch (error) {
    console.error('Error generating PDF:', error);
    res.status(500).send('An error occurred while generating the PDF');
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});



// Serve static files from the React app
app.use(express.static(path.join(__dirname, "../client/build")));

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "../client/build/index.html"));
});
