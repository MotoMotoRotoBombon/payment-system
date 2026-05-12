import { type ZodError } from 'zod'
import { type DomainError } from '../../domain/errors/index.js'

export class ValidationError extends Error {
  constructor(
    message: string,
    public readonly fields: Record<string, string[]>,
  ) {
    super(message)
    this.name = 'ValidationError'
  }
}

export class NotFoundError extends Error {
  constructor(
    public readonly resource: string,
    public readonly id: string,
  ) {
    super(`${resource} with id="${id}" not found`)
    this.name = 'NotFoundError'
  }
}

export class UnauthorizedError extends Error {
  constructor(message = 'Unauthorized') {
    super(message)
    this.name = 'UnauthorizedError'
  }
}

export class ForbiddenError extends Error {
  constructor(message = 'Forbidden') {
    super(message)
    this.name = 'ForbiddenError'
  }
}

export function formatZodError(error: ZodError): ValidationError {
  const fields: Record<string, string[]> = {}
  for (const issue of error.issues) {
    const path = issue.path.join('.')
    const key = path.length > 0 ? path : '_root'
    fields[key] ??= []
    fields[key].push(issue.message)
  }
  return new ValidationError('Validation failed', fields)
}

export function mapDomainErrorToHttp(error: DomainError): { statusCode: number; body: unknown } {
  const errorMap: Record<string, number> = {
    MERCHANT_NOT_ACTIVE: 403,
    INSUFFICIENT_FUNDS: 422,
    INVALID_TRANSACTION: 422,
    INVALID_STATUS_TRANSITION: 409,
    REFUND_EXCEEDS_AMOUNT: 422,
    DUPLICATE_RESOURCE: 409,
    RESOURCE_NOT_FOUND: 404,
    INVALID_PAYMENT_METHOD: 422,
    DISPUTE_ALREADY_RESOLVED: 409,
    WEBHOOK_DELIVERY_FAILED: 502,
    INVALID_MERCHANT_STATUS: 409,
  }

  const statusCode = errorMap[error.code] ?? 500
  return {
    statusCode,
    body: {
      error: {
        code: error.code,
        message: error.message,
      },
    },
  }
}
