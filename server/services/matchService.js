import {
  ProductCategory,
  Material,
  MaterialCategory,
  Supplier,
} from "../models/index.js";

export const getOrCreateMaterialCategory = async (categoryName) => {
  let category = await MaterialCategory.findOne({
    where: { name: categoryName },
  });
  if (!category) {
    category = await MaterialCategory.create({ name: categoryName });
  }
  return category.id;
};

export const getOrCreateSupplier = async (supplierName) => {
  if (!supplierName) supplierName = "Other";
  let supplier = await Supplier.findOne({
    where: { name: supplierName },
  });
  if (!supplier) {
    supplier = await Supplier.create({ name: supplierName });
  }
  return supplier.id;
};

export const getCategoryID = async (categoryName) => {
  if (!categoryName) categoryName = "Other";
  let category = await ProductCategory.findOne({
    where: { name: categoryName },
  });
  if (!category) {
    category = await ProductCategory.create({ name: categoryName });
  }
  return category.id;
};

export const getMaterialID = async (materialName, factorValue) => {
  let material = await Material.findOne({ where: { name: materialName } });
  if (!material) {
    const otherCategoryID = await getOrCreateMaterialCategory("Other");
    const otherSupplierID = await getOrCreateSupplier("Other");
    material = await Material.create({
      name: materialName,
      category_id: otherCategoryID,
      factor_value: factorValue,
      supplier_id: otherSupplierID,
    });
  }
  return material.id;
};
