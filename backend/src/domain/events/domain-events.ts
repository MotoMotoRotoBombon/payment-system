export interface DomainEvent {
  readonly eventId: string
  readonly eventType: string
  readonly occurredAt: Date
  readonly aggregateId: string
  readonly payload: Record<string, unknown>
}

export class TransactionCreatedEvent implements DomainEvent {
  readonly eventId: string
  readonly eventType = 'transaction.created'
  readonly occurredAt: Date
  readonly aggregateId: string
  readonly payload: Record<string, unknown>

  constructor(transactionId: string, amount: number, currency: string, merchantId: string) {
    this.eventId = crypto.randomUUID()
    this.occurredAt = new Date()
    this.aggregateId = transactionId
    this.payload = { transactionId, amount, currency, merchantId }
  }
}

export class PaymentSucceededEvent implements DomainEvent {
  readonly eventId: string
  readonly eventType = 'payment.succeeded'
  readonly occurredAt: Date
  readonly aggregateId: string
  readonly payload: Record<string, unknown>

  constructor(transactionId: string, amount: number, currency: string, merchantId: string) {
    this.eventId = crypto.randomUUID()
    this.occurredAt = new Date()
    this.aggregateId = transactionId
    this.payload = { transactionId, amount, currency, merchantId }
  }
}

export class PaymentFailedEvent implements DomainEvent {
  readonly eventId: string
  readonly eventType = 'payment.failed'
  readonly occurredAt: Date
  readonly aggregateId: string
  readonly payload: Record<string, unknown>

  constructor(transactionId: string, merchantId: string, reason: string) {
    this.eventId = crypto.randomUUID()
    this.occurredAt = new Date()
    this.aggregateId = transactionId
    this.payload = { transactionId, merchantId, reason }
  }
}

export class RefundProcessedEvent implements DomainEvent {
  readonly eventId: string
  readonly eventType = 'refund.processed'
  readonly occurredAt: Date
  readonly aggregateId: string
  readonly payload: Record<string, unknown>

  constructor(refundId: string, transactionId: string, amount: number, currency: string) {
    this.eventId = crypto.randomUUID()
    this.occurredAt = new Date()
    this.aggregateId = refundId
    this.payload = { refundId, transactionId, amount, currency }
  }
}

export class DisputeOpenedEvent implements DomainEvent {
  readonly eventId: string
  readonly eventType = 'dispute.opened'
  readonly occurredAt: Date
  readonly aggregateId: string
  readonly payload: Record<string, unknown>

  constructor(disputeId: string, transactionId: string, reason: string) {
    this.eventId = crypto.randomUUID()
    this.occurredAt = new Date()
    this.aggregateId = disputeId
    this.payload = { disputeId, transactionId, reason }
  }
}

export class PayoutCreatedEvent implements DomainEvent {
  readonly eventId: string
  readonly eventType = 'payout.created'
  readonly occurredAt: Date
  readonly aggregateId: string
  readonly payload: Record<string, unknown>

  constructor(payoutId: string, walletId: string, amount: number, currency: string) {
    this.eventId = crypto.randomUUID()
    this.occurredAt = new Date()
    this.aggregateId = payoutId
    this.payload = { payoutId, walletId, amount, currency }
  }
}
