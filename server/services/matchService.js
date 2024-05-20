import { ProductCategory, Material } from "../models/index.js";

export const getCategoryID = async (categoryName) => {
  if (!categoryName) return null;
  const category = await ProductCategory.findOne({
    where: { name: categoryName },
  });
  return category ? category.id : null;
};

export const getMaterialID = async (materialName) => {
  if (!materialName) return null;
  const material = await Material.findOne({ where: { name: materialName } });
  return material ? material.id : null;
};
