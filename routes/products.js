/**
 * Route: /api/products
 * Handles all product-related API endpoints.
 *
 * Endpoints:
 *   GET  /api/products          → Get all products (with optional filters)
 *   GET  /api/products/:id      → Get a single product by ID
 *   POST /api/products          → Add a new product
 */

const express = require("express");
const router = express.Router();
const store = require("../data/store");
const { validateProduct } = require("../validators");

// ─────────────────────────────────────────────
// GET /api/products
// Returns all products. Supports filtering.
// ─────────────────────────────────────────────
router.get("/", (req, res) => {
  const { category, minPrice, maxPrice, search } = req.query;
  let results = [...store.products];

  // Filter by category if ?category=electronics
  if (category) {
    results = results.filter((p) => p.category === category);
  }

  // Filter by minimum price if ?minPrice=500
  if (minPrice) {
    const min = parseFloat(minPrice);
    if (!isNaN(min)) results = results.filter((p) => p.price >= min);
  }

  // Filter by maximum price if ?maxPrice=2000
  if (maxPrice) {
    const max = parseFloat(maxPrice);
    if (!isNaN(max)) results = results.filter((p) => p.price <= max);
  }

  // Search by product name if ?search=keyboard
  if (search) {
    results = results.filter((p) =>
      p.name.toLowerCase().includes(search.toLowerCase())
    );
  }

  res.status(200).json({
    success: true,
    count: results.length,
    filters: {
      category: category || null,
      minPrice: minPrice || null,
      maxPrice: maxPrice || null,
      search: search || null,
    },
    data: results,
  });
});

// ─────────────────────────────────────────────
// GET /api/products/:id
// Returns a single product by ID.
// ─────────────────────────────────────────────
router.get("/:id", (req, res) => {
  const id = parseInt(req.params.id);

  if (isNaN(id)) {
    return res.status(400).json({
      success: false,
      error: "Invalid ID",
      message: "Product ID must be a number, e.g., /api/products/1",
    });
  }

  const product = store.products.find((p) => p.id === id);

  if (!product) {
    return res.status(404).json({
      success: false,
      error: "Product not found",
      message: `No product exists with ID ${id}`,
    });
  }

  res.status(200).json({
    success: true,
    data: product,
  });
});

// ─────────────────────────────────────────────
// POST /api/products
// Adds a new product after validating input.
// Body must contain: name, price, category, stock
// ─────────────────────────────────────────────
router.post("/", (req, res) => {
  const body = req.body;

  // Step 1: Check if body is present
  if (!body || Object.keys(body).length === 0) {
    return res.status(400).json({
      success: false,
      error: "Empty request body",
      message: "Please send product data in the request body as JSON",
      example: {
        name: "Wireless Mouse",
        price: 1299,
        category: "electronics",
        stock: 25,
      },
    });
  }

  // Step 2: Validate the data
  const errors = validateProduct(body);
  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      error: "Validation failed",
      issues: errors,
    });
  }

  // Step 3: Create the product
  const newProduct = {
    id: store.getNextProductId(),
    name: body.name.trim(),
    price: parseFloat(body.price.toFixed(2)), // Round to 2 decimal places
    category: body.category,
    stock: body.stock,
    createdAt: new Date().toISOString(),
  };

  store.products.push(newProduct);

  res.status(201).json({
    success: true,
    message: "Product created successfully",
    data: newProduct,
  });
});

module.exports = router;
