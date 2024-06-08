// // server/controllers/importController.js
// import JSZip from "jszip";
// import XLSX from "xlsx";
// import { Product, Component } from "../models/index.js"; // Adjusted for your models

// export const importProduct = async (req, res) => {
//   try {
//     const zip = await JSZip.loadAsync(req.file.buffer);
//     let xlsxData;

//     zip.forEach((relativePath, zipEntry) => {
//       if (zipEntry.name.endsWith(".xlsx")) {
//         xlsxData = zipEntry;
//       }
//     });

//     if (!xlsxData) {
//       return res.status(400).send("No Excel file found in the zip.");
//     }

//     const buffer = await xlsxData.async("nodebuffer");
//     const workbook = XLSX.read(buffer, { type: "buffer" });
//     const worksheet = workbook.Sheets[workbook.SheetNames[0]];
//     const data = XLSX.utils.sheet_to_json(worksheet, { header: 1 });

//     // Process data into products and components
//     let currentProduct = null;
//     const components = [];

//     data.forEach((row, index) => {
//       if (row && row.length && row[0] && index !== 0) {
//         // Assuming first row is headers
//         if (row[3] === 1) {
//           // Assuming 4th column is 'Level'
//           currentProduct = { name: row[0], category: row[1], image: row[2] }; // Adjust as per your columns
//         } else if (currentProduct) {
//           components.push({
//             name: row[0],
//             quantity: row[4],
//             parentId: currentProduct.id,
//           });
//         }
//       }
//     });

//     // Example of saving data, refine as per your DB logic
//     const savedProduct = await Product.create(currentProduct);
//     await Component.bulkCreate(
//       components.map((c) => ({ ...c, productId: savedProduct.id }))
//     );

//     res.json({ product: savedProduct, components });
//   } catch (error) {
//     console.error("Error during import:", error);
//     res.status(500).send("Server error");
//   }
// };
