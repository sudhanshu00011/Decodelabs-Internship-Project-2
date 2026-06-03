/**
 * Middleware: Request ID
 * Attaches a unique ID to every request.
 * This helps track a specific request through logs when debugging.
 * Every professional API does this.
 */

const requestId = (req, res, next) => {
  const id = `req_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`;
  req.requestId = id;
  res.setHeader("X-Request-ID", id); // Visible in response headers
  next();
};

module.exports = requestId;
