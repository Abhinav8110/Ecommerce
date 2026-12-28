
import express from "express";

import {
  createProfile,
  getProfile,
  updateProfile,
  createAddress,
  getUserAddresses,
  removeAddress,
} from "../controllers/user.controller.js";

import { authenticate } from "../middleware/auth.middleware.js";

const router = express.Router();

// All user routes require authentication
router.use(authenticate);

// Profile APIs
router.post("/profile", createProfile);
router.get("/me", getProfile);
router.put("/me", updateProfile);

// Address APIs
router.post("/addresses", createAddress);
router.get("/addresses", getUserAddresses);
router.delete("/addresses/:addressId", removeAddress);

export default router;
