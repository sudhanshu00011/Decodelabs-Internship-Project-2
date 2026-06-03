/**
 * Route: /api/health
 * A health check endpoint — every professional API has this.
 * It tells you: "Is the server alive and working?"
 * DevOps teams use this to automatically check if a server is up.
 */

const express = require("express");
const router = express.Router();

// GET /api/health
router.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    status: "UP",
    message: "DecodeLabs API is healthy and running",
    project: "Project 2 — Backend API Development",
    intern: "Full Stack Batch 2026",
    timestamp: new Date().toISOString(),
    uptime: `${Math.floor(process.uptime())} seconds`,
    requestId: req.requestId,
  });
});

module.exports = router;
