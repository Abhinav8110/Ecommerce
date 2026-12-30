
import express from "express";

import {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  archiveProduct,
} from "../controllers/product.controller.js";

import { authenticate } from "../middleware/auth.middleware.js";
import { authorizeRoles } from "../middleware/authorize.middleware.js";

const router = express.Router();

// Public routes
router.get("/", getProducts);
router.get("/:id", getProductById);

// Admin-only routes
router.post(
  "/",
  authenticate,
  authorizeRoles("admin"),
  createProduct
);

router.put(
  "/:id",
  authenticate,
  authorizeRoles("admin"),
  updateProduct
);

router.delete(
  "/:id",
  authenticate,
  authorizeRoles("admin"),
  archiveProduct
);

export default router;
