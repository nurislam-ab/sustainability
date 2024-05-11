import express from "express";
import {
  createProductComponent,
  getAllProductComponents,
  updateProductComponent,
  deleteProductComponent,
} from "../controllers/product_controller.js";
import {
  createMaterialCategory,
  getAllMaterialCategories,
  updateMaterialCategory,
  deleteMaterialCategory,
} from "../controllers/material_category_controller.js";

import {
  getAllProductCategories,
  createProductCategory,
  getProductCategoryById,
  updateProductCategory,
  deleteProductCategory,
} from "../controllers/product_category_controller.js";


const router = express.Router();

// Product routes
router.post("/products", createProductComponent);
router.get("/products", getAllProductComponents);
router.put("/products/:id", updateProductComponent);
router.delete("/products/:id", deleteProductComponent);

// Material Category routes
router.post("/material-categories", createMaterialCategory);
router.get("/material-categories", getAllMaterialCategories);
router.put("/material-categories/:id", updateMaterialCategory);
router.delete("/material-categories/:id", deleteMaterialCategory);

// Product Category routes
router.post("/product-categories", createProductCategory);
router.get("/product-categories", getAllProductCategories);
router.get("/product-categories/:id", getProductCategoryById);
router.put("/product-categories/:id", updateProductCategory);
router.delete("/product-categories/:id", deleteProductCategory);


export default router;