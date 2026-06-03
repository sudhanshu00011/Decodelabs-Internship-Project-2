/**
 * Middleware: Logger
 * Logs every incoming request — method, URL, timestamp, and response time.
 * This is what professional APIs use to track usage and debug issues.
 */

const logger = (req, res, next) => {
  const start = Date.now();
  const timestamp = new Date().toISOString();

  // Run next() first, then log when response is done
  res.on("finish", () => {
    const duration = Date.now() - start;
    const statusColor =
      res.statusCode >= 500 ? "❌" :
      res.statusCode >= 400 ? "⚠️" :
      res.statusCode >= 200 ? "✅" : "ℹ️";

    console.log(
      `${statusColor} [${timestamp}] ${req.method} ${req.originalUrl} → ${res.statusCode} (${duration}ms)`
    );
  });

  next();
};

module.exports = logger;
