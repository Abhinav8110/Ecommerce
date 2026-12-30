
import Product from "../models/product.model.js";

export const createProduct = async (productData, userId) => {
  const product = await Product.create({
    ...productData,
    createdBy: userId,
  });

  return product;
};

export const getAllProducts = async (query) => {
  const {
    search,
    category,
    brand,
    minPrice,
    maxPrice,
    page = 1,
    limit = 10,
    sortBy = "createdAt",
    order = "desc",
  } = query;

  const filter = {
    status: "active",
  };

  if (category) {
    filter.category = category;
  }

  if (brand) {
    filter.brand = brand;
  }

  if (search) {
    filter.$text = { $search: search };
  }

  if (minPrice !== undefined || maxPrice !== undefined) {
    filter.price = {};

    if (minPrice !== undefined) {
      filter.price.$gte = Number(minPrice);
    }

    if (maxPrice !== undefined) {
      filter.price.$lte = Number(maxPrice);
    }
  }

  const allowedSortFields = [
    "price",
    "createdAt",
    "name",
  ];

  const safeSortBy = allowedSortFields.includes(sortBy)
    ? sortBy
    : "createdAt";

  const safeOrder = order === "asc" ? 1 : -1;

  const pageNumber = Math.max(1, Number(page) || 1);
  const pageSize = Math.min(100, Math.max(1, Number(limit) || 10));

  const [products, totalProducts] = await Promise.all([
    Product.find(filter)
      .sort({ [safeSortBy]: safeOrder })
      .skip((pageNumber - 1) * pageSize)
      .limit(pageSize)
      .lean(),

    Product.countDocuments(filter),
  ]);

  return {
    products,
    pagination: {
      currentPage: pageNumber,
      totalPages: Math.ceil(totalProducts / pageSize),
      totalProducts,
      pageSize,
    },
  };
};

export const getProductById = async (productId) => {
  const product = await Product.findOne({
    _id: productId,
    status: "active",
  });

  if (!product) {
    throw new Error("Product not found");
  }

  return product;
};

export const updateProduct = async (productId, updateData) => {
  const allowedFields = [
    "name",
    "description",
    "shortDescription",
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

  const safeUpdateData = {};

  for (const field of allowedFields) {
    if (updateData[field] !== undefined) {
      safeUpdateData[field] = updateData[field];
    }
  }

  const product = await Product.findByIdAndUpdate(
    productId,
    { $set: safeUpdateData },
    {
      new: true,
      runValidators: true,
    }
  );

  if (!product) {
    throw new Error("Product not found");
  }

  return product;
};

export const archiveProduct = async (productId) => {
  const product = await Product.findByIdAndUpdate(
    productId,
    { $set: { status: "archived" } },
    { new: true }
  );

  if (!product) {
    throw new Error("Product not found");
  }

  return product;
};
