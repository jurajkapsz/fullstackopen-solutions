class NotFoundError extends Error {
  constructor(message = "resource not found") {
    super(message);
    this.status = 404;
  }
}

class UnauthorizedError extends Error {
  constructor(message = "unauthorized") {
    super(message);
    this.status = 401;
  }
}

class ForbiddenError extends Error {
  constructor(message = "forbidden") {
    super(message);
    this.status = 403;
  }
}

module.exports = { NotFoundError, UnauthorizedError, ForbiddenError };
