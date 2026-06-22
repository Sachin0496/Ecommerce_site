// Wraps an async route handler so thrown errors hit the error middleware.
export const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

// Lightweight typed error for controlled API failures.
export class ApiError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}
