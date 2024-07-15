import fs from "fs";
import path from "path";
import csv from "csv-parser";
import xlsx from "xlsx";
import CompanyProfile from "../models/CompanyProfile.js";
import Supplier from "../models/Supplier.js";
import Material from "../models/Material.js";
import MaterialCategory from "../models/MaterialCategory.js";
import ProductCategory from "../models/ProductCategory.js";

const importData = async (req, res, model) => {
  if (!req.file) {
    return res.status(400).json({ error: "No file uploaded" });
  }

  const filePath = req.file.path;
  const fileExt = path.extname(req.file.originalname).toLowerCase();

  try {
    switch (fileExt) {
      case ".csv":
        await importFromCSV(filePath, model);
        break;
      case ".xlsx":
      case ".xls":
        await importFromExcel(filePath, model);
        break;
      case ".json":
        await importFromJSON(filePath, model);
        break;
      default:
        throw new Error("Unsupported file format");
    }

    res.status(200).json({ message: `${model.name} imported successfully` });
  } catch (error) {
    console.error(`Failed to import ${model.name}:`, error);
    res.status(500).json({ error: `Failed to import ${model.name}` });
  } finally {
    fs.unlinkSync(filePath);
  }
};

const importFromCSV = (filePath, model) => {
  return new Promise((resolve, reject) => {
    const results = [];
    fs.createReadStream(filePath)
      .pipe(csv())
      .on("data", (data) => results.push(data))
      .on("end", async () => {
        try {
          await model.bulkCreate(results, {
            updateOnDuplicate: ["name"],
          });
          resolve();
        } catch (error) {
          reject(error);
        }
      });
  });
};

const importFromExcel = async (filePath, model) => {
  const workbook = xlsx.readFile(filePath);
  const sheetName = workbook.SheetNames[0];
  const sheet = workbook.Sheets[sheetName];
  const data = xlsx.utils.sheet_to_json(sheet);

  await model.bulkCreate(data, {
    updateOnDuplicate: ["name"],
  });
};

const importFromJSON = async (filePath, model) => {
  const data = JSON.parse(fs.readFileSync(filePath, "utf8"));

  await model.bulkCreate(data, {
    updateOnDuplicate: ["name"],
  });
};

export const importCompanies = (req, res) =>
  importData(req, res, CompanyProfile);
export const importSuppliers = (req, res) => importData(req, res, Supplier);
export const importMaterials = (req, res) => importData(req, res, Material);
export const importMaterialCategories = (req, res) =>
  importData(req, res, MaterialCategory);
export const importProductCategories = (req, res) =>
  importData(req, res, ProductCategory);
