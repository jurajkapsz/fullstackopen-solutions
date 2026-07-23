const logger = require("./logger");
const { NotFoundError } = require("./errors");

const unknownEndpoint = (_request, response) => {
  response.status(404).json({ error: "unknown endpoint" });
};

const errorHandler = (error, _request, response, _next) => {
  // Malformed JSON error
  if (
    error.status === 400 &&
    "body" in error &&
    error.type === "entity.parse.failed"
  ) {
    logger.error("ERROR: malformed json");
    return response.status(400).json({ error: "malformed json" });
  }

  // Invalid ID format error
  if (error.name === "CastError" && error.kind === "ObjectId") {
    logger.error(`ERROR: malformed id ${error.stringValue}`);
    return response.status(400).json({ error: "malformed id" });
  }

  // Resource not found error
  if (error instanceof NotFoundError) {
    return response.status(error.status).json({ error: error.message });
  }

  // Resource validation error
  if (error.name === "ValidationError") {
    return response.status(400).json({ error: error.message });
  }

  // Unique field constraint error
  if (error.code === 11000) {
    const [field] = Object.keys(error.keyValue);
    return response.status(400).json({ error: `${field} must be unique` });
  }

  // Default error
  logger.error("ERROR: HTTP 500: Internal Server Error");
  response.status(500).json({ error: "internal server error" });
};

module.exports = { errorHandler, unknownEndpoint };
