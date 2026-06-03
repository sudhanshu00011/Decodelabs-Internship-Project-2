/**
 * ============================================================
 *  DecodeLabs — Project 2: Backend API Development
 *  Intern: Full Stack Batch 2026
 *  Description: RESTful API with GET/POST endpoints,
 *               input validation, and proper error handling.
 * ============================================================
 */

const express = require("express");
const app = express();
const PORT = 3000;

// ─── Middleware ───────────────────────────────────────────────
app.use(express.json()); // Parse JSON request bodies
app.use(require("./middleware/logger"));     // Log every request
app.use(require("./middleware/requestId"));  // Attach unique ID to every request

// ─── Routes ──────────────────────────────────────────────────
app.use("/api/users",    require("./routes/users"));
app.use("/api/products", require("./routes/products"));
app.use("/api/health",   require("./routes/health"));

// ─── 404 Handler (unknown routes) ────────────────────────────
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: "Route not found",
    hint: `No endpoint exists at ${req.method} ${req.originalUrl}`,
  });
});

// ─── Global Error Handler ─────────────────────────────────────
app.use((err, req, res, next) => {
  console.error(`[ERROR] ${err.message}`);
  res.status(500).json({
    success: false,
    error: "Internal server error",
    message: err.message,
  });
});

// ─── Start Server ─────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n🚀 DecodeLabs API is running on http://localhost:${PORT}`);
  console.log(`📋 Available endpoints:`);
  console.log(`   GET  /api/health`);
  console.log(`   GET  /api/users`);
  console.log(`   GET  /api/users/:id`);
  console.log(`   POST /api/users`);
  console.log(`   GET  /api/products`);
  console.log(`   GET  /api/products/:id`);
  console.log(`   POST /api/products\n`);
});
