import {
  ProductCategory,
  Material,
  MaterialCategory,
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
    material = await Material.create({
      name: materialName,
      category_id: otherCategoryID,
      factor_value: factorValue,
    });
  }
  return material.id;
};
