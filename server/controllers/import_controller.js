import { importProductsAndComponents } from "../services/importService.js";
import JSZip from "jszip";
import { read, utils } from "xlsx";
import { getCategoryID, getMaterialID } from "../services/matchService.js";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";

// Fix for __dirname in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const importProductsController = async (req, res) => {
  const { file } = req;

  if (!file) {
    return res.status(400).send("No file provided.");
  }

  try {
    const zip = await JSZip.loadAsync(file.buffer);
    const xlsxFile = zip.file(/.*\.xlsx$/i)[0];

    if (!xlsxFile) {
      return res.status(400).send("ZIP file does not contain an XLSX file.");
    }

    const xlsxData = await xlsxFile.async("arraybuffer");
    const workbook = read(xlsxData, { type: "array" });
    const sheetName = workbook.SheetNames[0];
    const sheet = workbook.Sheets[sheetName];
    const rows = utils.sheet_to_json(sheet, { header: 1 });

    console.log("Rows parsed from XLSX:", rows);

    const images = [];
    zip.folder("images").forEach((relativePath, file) => {
      images.push(
        file.async("nodebuffer").then((data) => ({
          relativePath,
          data,
        }))
      );
    });

    const imageFiles = await Promise.all(images);

    const products = await processRows(rows, imageFiles);

    console.log("Processed Products:", JSON.stringify(products, null, 2));

    await importProductsAndComponents(products);
    res.send("Products and components imported successfully.");
  } catch (error) {
    console.error(error);
    res.status(500).send("Server error");
  }
};

const processRows = async (rows, images) => {
  const products = [];
  const parentStack = [];

  for (const row of rows.slice(1)) {
    const [
      name,
      productCategory,
      productImage,
      materialName,
      level,
      isLowestHierarchy,
      quantity,
      weight,
      totalQuantityWeight,
      singleQuantityMcf,
      mcf,
      totalQuantityMcf,
    ] = row;

    if (!name || !level) {
      console.warn(`Row is missing required fields.`);
      continue;
    }

    console.log("material name", materialName);

    const categoryID = await getCategoryID(productCategory); // Convert category name to ID
    const materialID = await getMaterialID(materialName); // Convert material name to ID

    console.log("MaterialID", materialID);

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
        product.image;
      }
    }
  }

  return products;
};
