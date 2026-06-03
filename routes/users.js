/**
 * Route: /api/users
 * Handles all user-related API endpoints.
 *
 * Endpoints:
 *   GET  /api/users         → Get all users (with optional search filter)
 *   GET  /api/users/:id     → Get a single user by their ID
 *   POST /api/users         → Create a new user
 */

const express = require("express");
const router = express.Router();
const store = require("../data/store");
const { validateUser } = require("../validators");

// ─────────────────────────────────────────────
// GET /api/users
// Returns all users. Supports ?search= query.
// ─────────────────────────────────────────────
router.get("/", (req, res) => {
  const { search, role } = req.query;
  let results = [...store.users];

  // Filter by name if ?search=arjun is passed
  if (search) {
    results = results.filter((u) =>
      u.name.toLowerCase().includes(search.toLowerCase())
    );
  }

  // Filter by role if ?role=admin is passed
  if (role) {
    results = results.filter((u) => u.role === role);
  }

  res.status(200).json({
    success: true,
    count: results.length,
    filters: { search: search || null, role: role || null },
    data: results,
  });
});

// ─────────────────────────────────────────────
// GET /api/users/:id
// Returns a single user by ID.
// ─────────────────────────────────────────────
router.get("/:id", (req, res) => {
  const id = parseInt(req.params.id);

  // Make sure the ID is actually a number
  if (isNaN(id)) {
    return res.status(400).json({
      success: false,
      error: "Invalid ID",
      message: "User ID must be a number, e.g., /api/users/1",
    });
  }

  const user = store.users.find((u) => u.id === id);

  if (!user) {
    return res.status(404).json({
      success: false,
      error: "User not found",
      message: `No user exists with ID ${id}`,
    });
  }

  res.status(200).json({
    success: true,
    data: user,
  });
});

// ─────────────────────────────────────────────
// POST /api/users
// Creates a new user after validating input.
// Body must contain: name, email, age, role
// ─────────────────────────────────────────────
router.post("/", (req, res) => {
  const body = req.body;

  // Step 1: Check if request body exists at all
  if (!body || Object.keys(body).length === 0) {
    return res.status(400).json({
      success: false,
      error: "Empty request body",
      message: "Please send user data in the request body as JSON",
      example: {
        name: "Your Name",
        email: "you@example.com",
        age: 22,
        role: "user",
      },
    });
  }

  // Step 2: Run validation — "The Gatekeeper Rule"
  const errors = validateUser(body);
  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      error: "Validation failed",
      issues: errors, // Show exactly what is wrong
    });
  }

  // Step 3: Check if email already exists (no duplicates!)
  const emailExists = store.users.some(
    (u) => u.email.toLowerCase() === body.email.toLowerCase()
  );
  if (emailExists) {
    return res.status(409).json({
      success: false,
      error: "Email already taken",
      message: `A user with email '${body.email}' already exists`,
    });
  }

  // Step 4: All checks passed — create the new user
  const newUser = {
    id: store.getNextUserId(),
    name: body.name.trim(),
    email: body.email.toLowerCase().trim(),
    age: body.age,
    role: body.role,
    createdAt: new Date().toISOString(),
  };

  store.users.push(newUser);

  // 201 = Created (not just 200 OK — be precise with status codes!)
  res.status(201).json({
    success: true,
    message: "User created successfully",
    data: newUser,
  });
});

module.exports = router;
