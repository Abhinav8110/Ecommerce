
import mongoose from "mongoose";

import {
  createProduct as createProductService,
  getAllProducts as getProductsService,
  getProductById as getProductByIdService,
  updateProduct as updateProductService,
  archiveProduct as archiveProductService,
} from "../services/product.service.js";

// Create product
export const createProduct = async (req, res) => {
  try {
    const {
      name,
      slug,
      description,
      sku,
      category,
      price,
    } = req.body;

    if (
      !name ||
      !slug ||
      !description ||
      !sku ||
      !category ||
      price === undefined
    ) {
      return res.status(400).json({
        success: false,
        message: "Required product fields are missing",
      });
    }

    if (!Number.isFinite(Number(price)) || Number(price) < 0) {
      return res.status(400).json({
        success: false,
        message: "Price must be a valid non-negative number",
      });
    }

 const product = await createProductService(
  req.body,
  req.user.userId
);

    return res.status(201).json({
      success: true,
      message: "Product created successfully",
      data: product,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Product SKU or slug already exists",
      });
    }

    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Get all products
export const getProducts = async (req, res) => {
  try {
    const result = await getProductsService(req.query);

    return res.status(200).json({
      success: true,
      ...result,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get product by ID
export const getProductById = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID",
      });
    }

    const product = await getProductByIdService(req.params.id);

    return res.status(200).json({
      success: true,
      data: product,
    });
  } catch (error) {
    return res.status(404).json({
      success: false,
      message: error.message,
    });
  }
};

// Update product
export const updateProduct = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID",
      });
    }

    const allowedFields = [
      "name",
      "slug",
      "description",
      "shortDescription",
      "sku",
      "category",
      "brand",
      "price",
      "compareAtPrice",
      "currency",
      "images",
      "attributes",
      "tags",
      "status",
      "isFeatured",
      "seo",
    ];

    const updateData = {};

    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updateData[field] = req.body[field];
      }
    }

    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({
        success: false,
        message: "No valid fields provided for update",
      });
    }

    const product = await updateProductService(
      req.params.id,
      updateData
    );

    return res.status(200).json({
      success: true,
      message: "Product updated successfully",
      data: product,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Product SKU or slug already exists",
      });
    }

    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// Archive product
export const archiveProduct = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid product ID",
      });
    }

    const product = await archiveProductService(req.params.id);

    return res.status(200).json({
      success: true,
      message: "Product archived successfully",
      data: product,
    });
  } catch (error) {
    return res.status(404).json({
      success: false,
      message: error.message,
    });
  }
};
