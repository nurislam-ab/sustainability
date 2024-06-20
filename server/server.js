// Import necessary modules
import express from "express";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import cors from "cors";
import sequelize from "./config/database.js";
import router from "./routes/index.js"; // an index.js in routes directory that imports all route files
import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./swaggerConfig.js";
import productRoutes from "./routes/productRoutes.js";
import componentRoutes from "./routes/componentRoutes.js";
import materialRoutes from "./routes/materialRoutes.js";
import puppeteer from 'puppeteer'; // Import Puppeteer

// Load environment variables
dotenv.config();

// Initialize Express app
const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
// Serve static files from the uploads folder
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.use("/api/products", productRoutes);
app.use("/api/components", componentRoutes);
app.use("/api/materials", materialRoutes);
// Swagger setup
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Set the port
const PORT = process.env.PORT || 3001;

// Apply middleware
app.use(cors()); // Enables CORS
app.use(express.json()); // Parses incoming JSON requests and puts the parsed data in req.body

// Initialize database
sequelize
  .sync({ alter: true }) // Use { alter: true } to update the schema in a non-destructive way
  .then(() => {
    console.log("Database connected and synced");
    // Start the server only if the database is connected and synced
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Failed to sync database: ", err);
  });

// Setup routes
app.use("/api", router); // This assumes all endpoints are prefixed with /api

// Add the PDF generation endpoint
app.get('/api/generate-pdf/', async (req, res) => {
  const { id } = req.query;
  try {
    const browser = await puppeteer.launch({
      headless: true,
      args: ["--no-sandbox", "--disable-setuid-sandbox"],
    });
    const page = await browser.newPage();
    await page.goto(`http://localhost:3000/pdf/${id}`, { 
      waitUntil: "networkidle2",
    });

    const pdfBuffer = await page.pdf({
      format: "A4",
      printBackground: true,
    });

    await browser.close();

    res.set({
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="report-${id}.pdf"`, 
    });

    res.send(pdfBuffer);
  } catch (error) {
    console.error('Error generating PDF:', error);
    res.status(500).send('Error generating PDF');
  }
});

// Basic route for testing server is working
app.get("/", (req, res) => {
  res.send("Hello World! Basic route is working fine.");
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send("Something broke!");
});

// Serve static files from the React app
app.use(express.static(path.join(__dirname, "../client/build")));

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "../client/build/index.html"));
});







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
// // app.get("/", (req, res) => {
// //   res.send("Hello World! Basic route ist working fine.");
// // });

// // Error handling middleware
// app.use((err, req, res, next) => {
//   console.error(err.stack);
//   res.status(500).send("Something broke!");
// });

// // Serve static files from the React app
// app.use(express.static(path.join(__dirname, "../client/build")));

// app.get("*", (req, res) => {
//   res.sendFile(path.join(__dirname, "../client/build/index.html"));
// });


// app.get("/generate-pdf", async (req, res) => {
//   try {
//     console.log("Starting PDF generation");
//     const browser = await puppeteer.launch({
//       headless: true,
//       args: ["--no-sandbox", "--disable-setuid-sandbox"],
//     });
//     console.log("Browser launched");

//     const page = await browser.newPage();
//     console.log("New page created");
//     await page.goto("http://localhost:3000/pdf", {
//       waitUntil: "networkidle2",
//     });
//     console.log("Page loaded");

//     const pdfBuffer = await page.pdf({
//       format: "A4",
//       printBackground: true,
//     });
//     console.log("PDF generated");

//     await browser.close();
//     console.log("Browser closed");

//     res.set({
//       "Content-Type": "application/pdf",
//       "Content-Disposition": 'attachment; filename="report.pdf"',
//     });
//     res.send(pdfBuffer);
//     console.log("PDF sent to client");
//   } catch (error) {
//     console.error("Error generating PDF:", error);
//     res.status(500).send("An error occurred while generating the PDF");
//   }
// });












// app.get("/generate-pdf", async (req, res) => {
//   try {
//     // Launch a headless browser
//     //const browser = await puppeteer.launch();
//     const browser = await puppeteer.launch({
//       headless: true,
//       args: ["--no-sandbox", "--disable-setuid-sandbox"],
//     });

//     const page = await browser.newPage();
//     // Navigate to the page you want to convert to PDF
//     // Assuming you want to render a React page served at a specific route
//     await page.goto("http://localhost:3000/page-to-print", {
//       waitUntil: "networkidle2",
//     });
//     // Generate the PDF
//     const pdfBuffer = await page.pdf({
//       format: "A4",
//       printBackground: true,
//     });
//     // Close the browser
//     await browser.close();
//     // Set the response headers to download the PDF
//     res.set({
//       "Content-Type": "application/pdf",
//       "Content-Disposition": 'attachment; filename="report.pdf"',
//     });
//     // Send the PDF buffer to the client
//     res.send(pdfBuffer);
//   } catch (error) {
//     console.error("Error generating PDF:", error);
//     res.status(500).send("An error occurred while generating the PDF");
//   }
// });



// app.get("/generate-pdf", async (req, res) => {
//   try {
//     console.log("Starting PDF generation");
//     const browser = await puppeteer.launch({
//       headless: true,
//       args: ["--no-sandbox", "--disable-setuid-sandbox"],
//     });
//     console.log("Browser launched");

//     const page = await browser.newPage();
//     await page.goto("http://localhost:3000/page-to-print", {
//       waitUntil: "networkidle2",
//     });
//     console.log("Page loaded");

//     const pdfBuffer = await page.pdf({
//       format: "A4",
//       printBackground: true,
//     });
//     console.log("PDF generated");

//     await browser.close();
//     console.log("Browser closed");

//     res.set({
//       "Content-Type": "application/pdf",
//       "Content-Disposition": 'attachment; filename="report.pdf"',
//     });
//     res.send(pdfBuffer);
//   } catch (error) {
//     console.error("Error generating PDF:", error);
//     res.status(500).send("An error occurred while generating the PDF");
//   }
// });

