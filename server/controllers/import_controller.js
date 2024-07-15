import { importProductsAndComponents } from "../services/importService.js";
import JSZip from "jszip";
import { read, utils } from "xlsx";
import { getCategoryID, getMaterialID } from "../services/matchService.js";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const importProductsController = async (req, res) => {
  const { file, body } = req;

  const { company_id } = body;

  if (!file) {
    console.log("No file provided.");
    return res.status(400).send("No file provided.");
  }

  if (!company_id) {
    console.log("No company ID provided.");
    return res.status(400).send("No company ID provided.");
  }

  console.log("File received:", file.mimetype, file.originalname);
  console.log("Company ID:", company_id);

  if (!file.buffer) {
    console.log("File buffer is not present.");
    return res.status(400).send("File buffer is not present.");
  }

  console.log("File buffer type:", typeof file.buffer);
  console.log("Buffer.isBuffer(file.buffer):", Buffer.isBuffer(file.buffer));

  if (!Buffer.isBuffer(file.buffer)) {
    console.log("File buffer is not a Buffer.");
    return res.status(400).send("Invalid file format.");
  }

  try {
    let rows;
    let imageFiles = [];

    if (
      file.mimetype === "application/zip" ||
      file.mimetype === "application/x-zip-compressed"
    ) {
      const zip = await JSZip.loadAsync(file.buffer);
      const xlsxFiles = zip.file(/.*\.xlsx$/i);
      if (xlsxFiles.length === 0) {
        console.log("ZIP file does not contain an XLSX file.");
        return res.status(400).send("ZIP file does not contain an XLSX file.");
      }
      const xlsxFile = xlsxFiles[0];

      if (!xlsxFile) {
        console.log("ZIP file does not contain an XLSX file.");
        return res.status(400).send("ZIP file does not contain an XLSX file.");
      }

      const xlsxData = await xlsxFile.async("arraybuffer");
      const workbook = read(xlsxData, { type: "array" });
      const sheetName = workbook.SheetNames[0];
      const sheet = workbook.Sheets[sheetName];
      rows = utils.sheet_to_json(sheet, { header: 1 });

      const images = [];
      zip.folder("images").forEach((relativePath, file) => {
        images.push(
          file.async("nodebuffer").then((data) => ({
            relativePath,
            data,
          }))
        );
      });

      imageFiles = await Promise.all(images);
    } else if (
      file.mimetype ===
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" ||
      file.mimetype === "text/csv"
    ) {
      const buffer = file.buffer;

      if (
        file.mimetype ===
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
      ) {
        const workbook = read(buffer, { type: "buffer" });
        const sheetName = workbook.SheetNames[0];
        const sheet = workbook.Sheets[sheetName];
        rows = utils.sheet_to_json(sheet, { header: 1 });
      } else if (file.mimetype === "text/csv") {
        rows = await new Promise((resolve, reject) => {
          const results = [];
          file.stream
            .pipe(csv())
            .on("data", (data) => results.push(data))
            .on("end", () => {
              resolve(results);
            })
            .on("error", (error) => {
              reject(error);
            });
        });
      }
    } else {
      console.log("Unsupported file type:", file.mimetype);
      return res.status(400).send("Unsupported file type.");
    }

    const products = await processRows(rows, imageFiles, company_id);

    await importProductsAndComponents(products);
    res.send("Products and components imported successfully.");
  } catch (error) {
    console.error("Error processing file:", error);
    res.status(500).send("Server error");
  }
};

const processRows = async (rows, images, company_id) => {
  const headerRow = rows[0].map((col) => col.toLowerCase());
  const columnIndices = getColumnIndices(headerRow);

  const products = [];
  const parentStack = [];

  for (const row of rows.slice(1)) {
    const name = row[columnIndices.name];
    const productCategory = row[columnIndices.productCategory] || "Other";
    const productImage = row[columnIndices.productImage];
    const materialName = row[columnIndices.materialName];
    const level = row[columnIndices.level];
    const isLowestHierarchy = row[columnIndices.isLowestHierarchy];
    const quantity = row[columnIndices.quantity];
    const weight = row[columnIndices.weight];
    const totalQuantityWeight = row[columnIndices.totalQuantityWeight];
    const singleQuantityMcf = row[columnIndices.singleQuantityMcf];
    const mcf = row[columnIndices.mcf];
    const totalQuantityMcf = row[columnIndices.totalQuantityMcf];
    const factorValue = row[columnIndices.factorValue]; // New column for factor value

    if (!name || !level) {
      console.warn(`Row is missing required fields.`);
      continue;
    }

    const categoryID = await getCategoryID(productCategory); // Convert category name to ID
    let materialID = null;

    if (isLowestHierarchy === "ja") {
      materialID = await getMaterialID(materialName, factorValue); // Convert material name to ID with factor value
    }

    const component = {
      name,
      level: parseInt(level, 10),
      quantity: quantity || null,
      weight: weight || null,
      total_quantity_mcf: totalQuantityMcf || null,
      is_lowest_hierarchy: isLowestHierarchy === "ja", // Interpret 'ja' as true, otherwise false
      material_id: materialID || null,
      children: [],
      parent_id: null,
      image: productImage || null,
      category_id: categoryID || null,
      total_quantity_weight: totalQuantityWeight,
      single_quantity_mcf: singleQuantityMcf,
      mcf: mcf,
      company_id: company_id,
    };

    if (component.level === 1) {
      products.push(component);
      parentStack.length = 0; // Clear parent stack for new product
    } else {
      while (
        parentStack.length > 0 &&
        parentStack[parentStack.length - 1].level >= component.level
      ) {
        parentStack.pop();
      }
      if (parentStack.length > 0) {
        component.parent_id = parentStack[parentStack.length - 1].name;
        parentStack[parentStack.length - 1].children.push(component);
      }
    }

    parentStack.push(component);
  }

  // Assign image data
  for (const product of products) {
    if (product.image) {
      const imageFile = images.find((img) =>
        img.relativePath.endsWith(product.image)
      );
      if (imageFile) {
        const imagePath = path.join(__dirname, "../uploads", product.image);
        await fs.promises.writeFile(imagePath, imageFile.data);
        console.log("Image saved to:", imagePath);
        console.log(product.image);
        product.image;
      }
    }
  }

  return products;
};

const getColumnIndices = (headerRow) => {
  const columnIndices = {};
  headerRow.forEach((columnName, index) => {
    switch (columnName) {
      case "name":
      case "description":
      case "product name":
      case "objektname":
        columnIndices.name = index;
        break;
      case "productCategory":
      case "product category":
        columnIndices.productCategory = index;
        break;
      case "productImage":
      case "product image":
      case "image":
        columnIndices.productImage = index;
        break;
      case "materialName":
      case "material name":
      case "Werkstoff":
      case "werkstoff":
        columnIndices.materialName = index;
        break;
      case "level":
      case "hierarchy":
      case "stufe":
        columnIndices.level = index;
        break;
      case "isLowestHierarchy":
      case "is lowest hierarchy":
      case "lowestHierarchy":
      case "lowest hierarchy":
      case "lowesthierarchy":
        columnIndices.isLowestHierarchy = index;
        break;
      case "quantity":
      case "anzahl":
        columnIndices.quantity = index;
        break;
      case "weight":
      case "gewicht":
        columnIndices.weight = index;
        break;
      case "totalQuantityWeight":
      case "totalquantityweight":
      case "total quantity weight":
        columnIndices.totalQuantityWeight = index;
        break;
      case "singleQuantityMcf":
      case "singlequantitymcf":
      case "single quantity mcf":
        columnIndices.singleQuantityMcf = index;
        break;
      case "mcf":
        columnIndices.mcf = index;
        break;
      case "totalQuantityMcf":
      case "totalquantitymcf":
      case "total quantity mcf":
        columnIndices.totalQuantityMcf = index;
        break;
      case "factorValue":
      case "factorvalue":
      case "factor value":
        columnIndices.factorValue = index;
        break;
      case "materialCategory":
      case "material category":
        columnIndices.materialCategory = index;
        break;
      default:
        console.warn(`Unknown column name: ${columnName}`);
    }
  });
  return columnIndices;
};
