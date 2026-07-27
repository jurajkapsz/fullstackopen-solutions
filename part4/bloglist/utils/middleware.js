const jwt = require("jsonwebtoken");
const User = require("../models/user");
const logger = require("./logger");
const {
  NotFoundError,
  UnauthorizedError,
  ForbiddenError,
} = require("./errors");

const tokenExtractor = (request, _response, next) => {
  const auth = request.get("authorization");

  if (!auth) return next();

  const TOKEN_REGEX = /^bearer\s+(?<token>\S+)\s*$/i;
  const match = TOKEN_REGEX.exec(auth);

  if (!match) return next();

  request.token = match.groups.token;

  next();
};

const userExtractor = async (request, _response, next) => {
  const { token } = request;

  if (!token) return next();

  try {
    const userToken = jwt.verify(token, process.env.SECRET);
    const user = await User.findById(userToken.id);

    if (!user) throw new UnauthorizedError();

    request.user = user;

    next();
  } catch (error) {
    next(error);
  }
};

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

  // Invalid JWT token error
  if (error.name === "JsonWebTokenError") {
    return response.status(401).json({ error: "invalid token" });
  }

  // Unauthorized error
  if (error instanceof UnauthorizedError) {
    return response.status(error.status).json({ error: error.message });
  }

  // Forbidden error
  if (error instanceof ForbiddenError) {
    return response.status(error.status).json({ error: error.message });
  }

  // Default error
  logger.error("ERROR: HTTP 500: Internal Server Error");
  response.status(500).json({ error: "internal server error" });
};

module.exports = {
  tokenExtractor,
  userExtractor,
  errorHandler,
  unknownEndpoint,
};
