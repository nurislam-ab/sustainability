import express from "express";
import multer from "multer";

import {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  getProductComponents,
  getComponentsGroupedByMaterials,
  fetchComponentsTree,
  deleteProductAndComponents,
  bulkDeleteProducts,
} from "../controllers/product_controller.js";

import {
  createProductCategory,
  getProductCategories,
  getProductCategoryById,
  updateProductCategory,
  deleteProductCategory,
  bulkDeleteProductCategories,
} from "../controllers/product_category_controller.js";

import {
  createMaterialCategory,
  getMaterialCategories,
  getMaterialCategoryById,
  updateMaterialCategory,
  deleteMaterialCategory,
  bulkDeleteMaterialCategories,
} from "../controllers/material_category_controller.js";

import {
  createMaterial,
  getMaterials,
  getMaterialById,
  updateMaterial,
  deleteMaterial,
} from "../controllers/material_controller.js";

import {
  createComponent,
  getComponents,
  getComponentById,
  updateComponent,
  deleteComponent,
  getChildren,
  handleSaveComponents,
} from "../controllers/component_controller.js";

import {
  getSimulations,
  getSimulationById,
  createSimulation,
  updateSimulation,
  deleteSimulation,
} from "../controllers/simulation_controller.js";

import {
  getCompanyById,
  getCompanyProfiles,
  createCompanyProfile,
  updateCompanyProfile,
  deleteCompanyProfile,
  checkCompanyName,
  bulkDeleteCompanies,
} from "../controllers/company_controller.js";

import { uploadImage, uploadFiles } from "../config/upload.js";
import { importProductsController } from "../controllers/import_controller.js";

import {
  importCompanies,
  importSuppliers,
  importMaterials,
  importMaterialCategories,
  importProductCategories,
} from "../controllers/bulk_import_controller.js";

import {
  createSupplier,
  getSuppliers,
  getSupplierById,
  updateSupplier,
  deleteSupplier,
  getMaterialsBySupplier,
  bulkDeleteSuppliers,
} from "../controllers/supplier_controller.js";
// import { importProduct } from "../controllers/import_product_controller.js";

const router = express.Router();

const storage = multer.memoryStorage();
const uploadArchive = multer({ storage: multer.memoryStorage() });
const upload = multer({ dest: "uploads/" });

router.post(
  "/products/import",
  uploadArchive.single("file"),
  importProductsController
);
// Product routes
router.post("/products", uploadImage.single("image"), createProduct);
router.get("/products", getProducts);
router.get("/products/:id", getProductById);
router.get("/products/:productId/components", getProductComponents);
router.get(
  "/products/:productId/component-materials",
  getComponentsGroupedByMaterials
);
router.put("/products/:id", upload.single("image"), updateProduct);
router.post("/products/:productId/components", handleSaveComponents);
router.post("/products/bulk-delete", bulkDeleteProducts);

// Product Category Routes
router.post("/product-categories", createProductCategory);
router.get("/product-categories", getProductCategories);
router.get("/product-categories/:id", getProductCategoryById);
router.put("/product-categories/:id", updateProductCategory);
router.delete("/product-categories/:id", deleteProductCategory);
router.post("/product-categories/bulk-delete", bulkDeleteProductCategories);

// Material Category Routes
router.post("/material-categories", createMaterialCategory);
router.get("/material-categories", getMaterialCategories);
router.get("/material-categories/:id", getMaterialCategoryById);
router.put("/material-categories/:id", updateMaterialCategory);
router.delete("/material-categories/:id", deleteMaterialCategory);
router.post("/material-categories/bulk-delete", bulkDeleteMaterialCategories);

// Material Routes
router.post("/materials", createMaterial);
router.get("/materials", getMaterials);
router.get("/materials/:id", getMaterialById);
router.put("/materials/:id", updateMaterial);
router.delete("/materials/:id", deleteMaterial);

// Component Routes
router.post("/components", createComponent);
router.get("/components", getComponents);
router.get("/components/:id", getComponentById);
router.put("/components/:id", updateComponent);
router.delete("/components/:id", deleteComponent);
router.get("/components/children/:parentId", getChildren);
router.post("/products/:productId/components", handleSaveComponents);

// Simulation routes
router.get("/simulations", getSimulations);
router.get("/simulations/:id", getSimulationById);
router.post("/simulations", createSimulation);
router.put("/simulations/:id", updateSimulation);
router.delete("/simulations/:id", deleteSimulation);

// Company routes
router.get("/companies/check-name", checkCompanyName);
router.get("/companies/:id", getCompanyById);
router.get("/companies", getCompanyProfiles);
router.post("/companies", createCompanyProfile);
router.put("/companies/:id", updateCompanyProfile);
router.delete("/companies/:id", deleteCompanyProfile);
router.post("/companies/bulk-delete", bulkDeleteCompanies);

// Supplier routes
router.post("/suppliers", createSupplier);
router.get("/suppliers", getSuppliers);
router.get("/suppliers/:id", getSupplierById);
router.put("/suppliers/:id", updateSupplier);
router.delete("/suppliers/:id", deleteSupplier);
router.get("/suppliers/:id/materials", getMaterialsBySupplier);
router.post("/suppliers/bulk-delete", bulkDeleteSuppliers);

router.get("/products/:productId/components-tree", async (req, res) => {
  const { productId } = req.params;

  try {
    const tree = await fetchComponentsTree(productId);
    res.json(tree); // Send the response as JSON
  } catch (error) {
    console.error(
      `Error processing request for product ID: ${productId}`,
      error
    );
    res.status(500).json({ error: "Internal Server Error" });
  }
});

router.delete("/products/:productId", async (req, res) => {
  const { productId } = req.params;
  console.log("productId from the BE", productId);
  try {
    const message = await deleteProductAndComponents(productId);
    res.send(message);
  } catch (error) {
    res.status(500).send(error.message);
  }
});

router.post(
  "/products/import",
  upload.single("file"),
  importProductsController
);
router.post("/companies/import", upload.single("file"), importCompanies);
router.post("/suppliers/import", upload.single("file"), importSuppliers);
router.post("/materials/import", upload.single("file"), importMaterials);
router.post(
  "/material-categories/import",
  upload.single("file"),
  importMaterialCategories
);
router.post(
  "/product-categories/import",
  upload.single("file"),
  importProductCategories
);

export default router;
