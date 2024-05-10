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

const router = express.Router();

// Product routes
router.post("/products", createProductComponent);
router.get("/products", getAllProductComponents);
router.put("/products/:id", updateProductComponent);
router.delete("/products/:id", deleteProductComponent);

// Material Category routes
router.post("/api/material-categories", createMaterialCategory);
router.get("/api/material-categories", getAllMaterialCategories);
router.put("/api/material-categories/:id", updateMaterialCategory);
router.delete("/api/material-categories/:id", deleteMaterialCategory);

export default router;