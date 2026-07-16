const logger = require("./logger");

const unknownEndpoint = (_request, response) => {
  response.status(404).json({ error: "unknown endpoint" });
};

const errorHandler = (error, _request, response, _next) => {
  // Resource validation error
  if (error.name === "ValidationError") {
    return response.status(400).json({ error: error.message });
  }

  // Default error
  logger.error("ERROR: HTTP 500: Internal Server Error");
  response.status(500).json({ error: "internal server error" });
};

module.exports = { errorHandler, unknownEndpoint };
