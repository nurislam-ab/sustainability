import ProductCategory from "./ProductCategory.js";
import MaterialCategory from "./MaterialCategory.js";
import Material from "./Material.js";
import Product from "./Product.js";
import Component from "./Component.js";

// Define associations
ProductCategory.hasMany(Product, { foreignKey: "category_id", as: "products" });
MaterialCategory.hasMany(Material, {
  foreignKey: "category_id",
  as: "materials",
});

Product.belongsTo(ProductCategory, {
  foreignKey: "category_id",
  as: "productCategory",
});
Product.belongsTo(Material, {
  foreignKey: "material_id",
  as: "productMaterial",
});
Product.hasMany(Component, { foreignKey: "product_id", as: "components" });

Material.belongsTo(MaterialCategory, {
  foreignKey: "category_id",
  as: "materialCategory",
});

Component.belongsTo(Product, { foreignKey: "product_id", as: "product" });
Component.belongsTo(Material, {
  foreignKey: "material_id",
  as: "componentMaterial",
});
Component.belongsTo(Component, { foreignKey: "parent_id", as: "parent" });
Component.hasMany(Component, { foreignKey: "parent_id", as: "children" });

export { ProductCategory, MaterialCategory, Material, Product, Component };
