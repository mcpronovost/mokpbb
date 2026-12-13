import type { ErrorRequestHandler } from "express";

type ErrorFields = Record<string, unknown>;

export class MokpError extends Error {
  code: string;
  statusCode: number;
  fields?: ErrorFields;

  constructor(code: string, message: string, statusCode = 500, fields?: ErrorFields) {
    super(message);
    this.name = this.constructor.name;
    this.code = code;
    this.statusCode = statusCode;
    this.fields = fields;
  }

  toJSON() {
    const error: { code: string; message: string; fields?: ErrorFields } = {
      code: this.code,
      message: this.message,
    };

    if (this.fields) {
      error.fields = this.fields;
    }

    return { error };
  }
}

export class BadRequestError extends MokpError {
  constructor(message = "Bad request", fields?: ErrorFields) {
    super("bad_request", message, 400, fields);
  }
}

export class UnauthorizedError extends MokpError {
  constructor(message = "Unauthorized") {
    super("unauthorized", message, 401);
  }
}

export class ForbiddenError extends MokpError {
  constructor(message = "Forbidden") {
    super("forbidden", message, 403);
  }
}

export class NotFoundError extends MokpError {
  constructor(message = "Not found") {
    super("not_found", message, 404);
  }
}

export class ConflictError extends MokpError {
  constructor(message = "Conflict", fields?: ErrorFields) {
    super("conflict", message, 409, fields);
  }
}

export class TooManyRequestsError extends MokpError {
  constructor(message = "Too many requests") {
    super("too_many_requests", message, 429);
  }
}

const errorHandler: ErrorRequestHandler = (error, _req, res, next) => {
  if (res.headersSent) {
    next(error);
    return;
  }

  if (error instanceof MokpError) {
    res.status(error.statusCode).json(error.toJSON());
    return;
  }

  const status = error.statusCode ?? error.status;
  if (status >= 400 && status < 500) {
    res.status(status).json(new MokpError("bad_request", error.message, status).toJSON());
    return;
  }

  console.error(error);

  const fallback = new MokpError("internal_error", "An unexpected error occurred", 500);
  res.status(fallback.statusCode).json(fallback.toJSON());
};

export default errorHandler;
