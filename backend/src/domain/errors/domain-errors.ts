export class DomainError extends Error {
  public readonly code: string

  constructor(message: string, code: string) {
    super(message)
    this.name = this.constructor.name
    this.code = code
  }
}

export class MerchantNotActiveError extends DomainError {
  constructor(merchantId: string) {
    super(`Merchant "${merchantId}" is not active`, 'MERCHANT_NOT_ACTIVE')
    this.name = 'MerchantNotActiveError'
  }
}

export class InsufficientFundsError extends DomainError {
  constructor(walletId: string, requested: string, available: string) {
    super(
      `Insufficient funds in wallet "${walletId}": requested ${requested}, available ${available}`,
      'INSUFFICIENT_FUNDS',
    )
    this.name = 'InsufficientFundsError'
  }
}

export class InvalidTransactionError extends DomainError {
  constructor(transactionId: string, reason: string) {
    super(`Invalid transaction "${transactionId}": ${reason}`, 'INVALID_TRANSACTION')
    this.name = 'InvalidTransactionError'
  }
}

export class InvalidTransactionStatusTransitionError extends DomainError {
  constructor(from: string, to: string) {
    super(`Cannot transition transaction from ${from} to ${to}`, 'INVALID_STATUS_TRANSITION')
    this.name = 'InvalidTransactionStatusTransitionError'
  }
}

export class RefundExceedsAmountError extends DomainError {
  constructor(refundAmount: string, transactionAmount: string) {
    super(
      `Refund amount ${refundAmount} exceeds transaction amount ${transactionAmount}`,
      'REFUND_EXCEEDS_AMOUNT',
    )
    this.name = 'RefundExceedsAmountError'
  }
}

export class DuplicateResourceError extends DomainError {
  constructor(resource: string, field: string, value: string) {
    super(`${resource} with ${field}="${value}" already exists`, 'DUPLICATE_RESOURCE')
    this.name = 'DuplicateResourceError'
  }
}

export class ResourceNotFoundError extends DomainError {
  constructor(resource: string, id: string) {
    super(`${resource} with id="${id}" not found`, 'RESOURCE_NOT_FOUND')
    this.name = 'ResourceNotFoundError'
  }
}

export class WebhookDeliveryFailedError extends DomainError {
  constructor(endpointId: string, attempt: number) {
    super(
      `Webhook delivery to endpoint "${endpointId}" failed after ${attempt} attempts`,
      'WEBHOOK_DELIVERY_FAILED',
    )
    this.name = 'WebhookDeliveryFailedError'
  }
}

export class DisputeAlreadyResolvedError extends DomainError {
  constructor(disputeId: string) {
    super(`Dispute "${disputeId}" is already resolved`, 'DISPUTE_ALREADY_RESOLVED')
    this.name = 'DisputeAlreadyResolvedError'
  }
}

export class InvalidPaymentMethodError extends DomainError {
  constructor(reason: string) {
    super(`Invalid payment method: ${reason}`, 'INVALID_PAYMENT_METHOD')
    this.name = 'InvalidPaymentMethodError'
  }
}
