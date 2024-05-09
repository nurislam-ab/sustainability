import express from "express";
import {
  createProductComponent,
  getAllProductComponents,
  updateProductComponent,
  deleteProductComponent,
} from "../controllers/product_controller.js";

const router = express.Router();

router.post("/products", createProductComponent);
router.get("/products", getAllProductComponents);
router.put("/products/:id", updateProductComponent);
router.delete("/products/:id", deleteProductComponent);

export default router;
