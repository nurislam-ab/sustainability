import ProductCategory from "./ProductCategory.js";
import MaterialCategory from "./MaterialCategory.js";
import Material from "./Material.js";
import Product from "./Product.js";
import Component from "./Component.js";
import Simulation from "./Simulation.js";
import CompanyProfile from "./CompanyProfile.js";
import Supplier from "./Supplier.js";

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
Product.belongsTo(CompanyProfile, { foreignKey: "company_id", as: "company" });

Simulation.belongsTo(Product, { foreignKey: "product_id", as: "product" });
Simulation.belongsTo(Component, {
  foreignKey: "component_id",
  as: "component",
});
Simulation.belongsTo(Material, { foreignKey: "material_id", as: "material" });
Simulation.belongsTo(ProductCategory, {
  foreignKey: "category_id",
  as: "category",
});
Simulation.belongsTo(CompanyProfile, {
  foreignKey: "company_id",
  as: "company",
});

Material.belongsTo(MaterialCategory, {
  foreignKey: "category_id",
  as: "materialCategory",
});

Material.belongsTo(Supplier, {
  foreignKey: "supplier_id",
  as: "supplier",
});

Component.belongsTo(Product, { foreignKey: "product_id", as: "product" });
Component.belongsTo(Material, {
  foreignKey: "material_id",
  as: "componentMaterial",
});
Component.belongsTo(Component, { foreignKey: "parent_id", as: "parent" });
Component.hasMany(Component, { foreignKey: "parent_id", as: "children" });

CompanyProfile.hasMany(Simulation, {
  foreignKey: "company_id",
  as: "simulations",
});

CompanyProfile.hasMany(Product, {
  foreignKey: "company_id",
  as: "products",
});

//not sure about this ones
// CompanyProfile.hasMany(Product, { foreignKey: "company_id", as: "products" });
// CompanyProfile.hasMany(Component, { foreignKey: "company_id", as: "components" });
// CompanyProfile.hasMany(Material, { foreignKey: "company_id", as: "materials" });
// CompanyProfile.hasMany(ProductCategory, { foreignKey: "company_id", as: "productCategories" });
// CompanyProfile.hasMany(MaterialCategory, { foreignKey: "company_id", as: "materialCategories" });

export {
  ProductCategory,
  MaterialCategory,
  Material,
  Product,
  Component,
  Simulation,
  CompanyProfile,
  Supplier,
};
