export class AppError extends Error {
  public readonly status: number;
  public readonly code: string;

  constructor(message: string, status: number = 500, code: string = 'INTERNAL_ERROR', options?: ErrorOptions) {
    super(message, options);
    this.name = 'AppError';
    this.status = status;
    this.code = code;
  }
}

export class ValidationError extends AppError {
  constructor(message: string, options?: ErrorOptions) {
    super(message, 400, 'VALIDATION_ERROR', options);
    this.name = 'ValidationError';
  }
}

export class UnauthenticatedError extends AppError {
  constructor(message = 'You must be logged in', options?: ErrorOptions) {
    super(message, 401, 'UNAUTHENTICATED', options);
    this.name = 'UnauthenticatedError';
  }
}

export class RateLimitError extends AppError {
  constructor(options?: ErrorOptions) {
    super('Too many requests. Please try again later.', 429, 'RATE_LIMIT', options);
    this.name = 'RateLimitError';
  }
}
