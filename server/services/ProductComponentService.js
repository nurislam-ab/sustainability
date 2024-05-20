import JSZip from "jszip";
import { read, utils } from "xlsx";
import fs from "fs";
import path from "path";
import { Product, Component } from "../models/index.js";

export const importProductsAndComponents = async (file) => {
  const zip = await JSZip.loadAsync(fs.readFileSync(file.path));
  const xlsxFile = zip.file(/.*\.xlsx$/i)[0];
  const images = zip.folder("images");

  if (!xlsxFile) {
    throw new Error("ZIP file does not contain an XLSX file.");
  }

  const xlsxData = await xlsxFile.async("arraybuffer");
  const workbook = read(xlsxData, { type: "array" });
  const sheetName = workbook.SheetNames[0];
  const sheet = workbook.Sheets[sheetName];
  const rows = utils.sheet_to_json(sheet, { header: 1 });

  const products = [];
  const components = [];

  rows.slice(1).forEach((row) => {
    const [
      productName,
      productImage,
      quantity,
      weight,
      productCategory,
      level,
      parentId,
      isLowestHierarchy,
      materialId,
    ] = row;
    const component = {
      productName,
      quantity,
      weight,
      level,
      parentId,
      isLowestHierarchy: isLowestHierarchy === "ja",
      materialId,
      children: [],
    };

    if (level === 1) {
      products.push({
        productName,
        productImage,
        quantity,
        weight,
        productCategory,
        isLowestHierarchy: isLowestHierarchy === "ja",
        materialId,
        components: [],
      });
    } else {
      components.push(component);
    }
  });

  const map = {};
  components.forEach((component) => {
    map[component.productName] = component;
  });

  components.forEach((component) => {
    if (component.parentId) {
      const parent = map[component.parentId];
      if (parent) {
        parent.children = parent.children || [];
        parent.children.push(component);
      }
    }
  });

  // Save products and components in the database
  for (const product of products) {
    const savedProduct = await Product.create({
      name: product.productName,
      image: product.productImage,
      weight: product.weight,
      quantity: product.quantity,
      category_id: product.productCategory,
      is_lowest_hierarchy: product.isLowestHierarchy,
      material_id: product.materialId,
    });

    await saveComponentsRecursively(
      product.components,
      savedProduct.id,
      images
    );
  }

  // Remove the uploaded file after processing
  fs.unlinkSync(file.path);
};

const saveComponentsRecursively = async (
  components,
  productId,
  parentId = null
) => {
  for (const component of components) {
    const savedComponent = await Component.create({
      product_id: productId,
      parent_id: parentId,
      name: component.productName,
      material_id: component.materialId,
      weight: component.weight,
      quantity: component.quantity,
      total_quantity_mcf: component.total_quantity_mcf,
      is_lowest_hierarchy: component.isLowestHierarchy,
      level: component.level,
    });

    // Save child components recursively
    if (component.children && component.children.length > 0) {
      await saveComponentsRecursively(
        component.children,
        productId,
        savedComponent.id
      );
    }
  }
};
