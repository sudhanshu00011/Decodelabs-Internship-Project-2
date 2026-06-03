/**
 * Validators
 * These are the "Gatekeeper" functions from the PDF.
 * NEVER trust what a user sends you — always validate it first.
 *
 * Two layers of validation (just like the PDF showed):
 * 1. Syntactic  → Is the format correct? (e.g., is email actually an email?)
 * 2. Semantic   → Is the logic valid?    (e.g., is age a positive number?)
 */

// ─── User Validator ──────────────────────────────────────────
const validateUser = (data) => {
  const errors = [];

  // --- Syntactic Validation ---
  if (!data.name || typeof data.name !== "string") {
    errors.push("'name' is required and must be text");
  } else if (data.name.trim().length < 2) {
    errors.push("'name' must be at least 2 characters long");
  } else if (data.name.trim().length > 50) {
    errors.push("'name' must not exceed 50 characters");
  }

  if (!data.email || typeof data.email !== "string") {
    errors.push("'email' is required");
  } else {
    // Simple email format check using regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
      errors.push("'email' must be a valid email address (e.g., user@example.com)");
    }
  }

  if (!data.age && data.age !== 0) {
    errors.push("'age' is required");
  } else if (typeof data.age !== "number") {
    errors.push("'age' must be a number");
  } else if (data.age < 1 || data.age > 120) {
    // --- Semantic Validation ---
    errors.push("'age' must be between 1 and 120 — that's a human limit!");
  }

  if (!data.role) {
    errors.push("'role' is required");
  } else if (!["admin", "user", "moderator"].includes(data.role)) {
    errors.push("'role' must be one of: admin, user, moderator");
  }

  return errors; // Empty array = all good. Has items = something is wrong.
};

// ─── Product Validator ───────────────────────────────────────
const validateProduct = (data) => {
  const errors = [];

  if (!data.name || typeof data.name !== "string") {
    errors.push("'name' is required and must be text");
  } else if (data.name.trim().length < 2) {
    errors.push("'name' must be at least 2 characters long");
  }

  if (data.price === undefined || data.price === null) {
    errors.push("'price' is required");
  } else if (typeof data.price !== "number") {
    errors.push("'price' must be a number");
  } else if (data.price < 0) {
    // Semantic: a price cannot be negative
    errors.push("'price' cannot be negative");
  }

  if (!data.category || typeof data.category !== "string") {
    errors.push("'category' is required");
  } else if (!["electronics", "clothing", "food", "books", "other"].includes(data.category)) {
    errors.push("'category' must be one of: electronics, clothing, food, books, other");
  }

  if (data.stock === undefined || data.stock === null) {
    errors.push("'stock' is required");
  } else if (!Number.isInteger(data.stock)) {
    errors.push("'stock' must be a whole number (integer)");
  } else if (data.stock < 0) {
    errors.push("'stock' cannot be negative");
  }

  return errors;
};

module.exports = { validateUser, validateProduct };
