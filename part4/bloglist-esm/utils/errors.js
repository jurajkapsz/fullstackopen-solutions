export class NotFoundError extends Error {
  constructor(message = "resource not found") {
    super(message);
    this.status = 404;
  }
}

export class UnauthorizedError extends Error {
  constructor(message = "unauthorized") {
    super(message);
    this.status = 401;
  }
}

export class ForbiddenError extends Error {
  constructor(message = "forbidden") {
    super(message);
    this.status = 403;
  }
}

export class MalformedObjectIdError extends Error {
  constructor(id, message = "malformed id") {
    super(message);
    this.id = id;
    this.status = 400;
  }
}
