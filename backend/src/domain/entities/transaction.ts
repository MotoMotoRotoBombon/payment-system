import type { Currency, Money } from '../value-objects/index.js'
import {
  InvalidTransactionError,
  InvalidTransactionStatusTransitionError,
} from '../errors/index.js'

export enum TransactionStatus {
  PENDING = 'PENDING',
  PROCESSING = 'PROCESSING',
  SUCCEEDED = 'SUCCEEDED',
  FAILED = 'FAILED',
  CANCELED = 'CANCELED',
}

export enum TransactionType {
  PAYMENT = 'PAYMENT',
  REFUND = 'REFUND',
  PARTIAL_REFUND = 'PARTIAL_REFUND',
}

const VALID_TRANSITIONS: Record<TransactionStatus, TransactionStatus[]> = {
  [TransactionStatus.PENDING]: [TransactionStatus.PROCESSING, TransactionStatus.CANCELED],
  [TransactionStatus.PROCESSING]: [TransactionStatus.SUCCEEDED, TransactionStatus.FAILED],
  [TransactionStatus.SUCCEEDED]: [],
  [TransactionStatus.FAILED]: [],
  [TransactionStatus.CANCELED]: [],
}

export class Transaction {
  private constructor(
    private _id: string,
    private _amount: Money,
    private _status: TransactionStatus,
    private _type: TransactionType,
    private _merchantId: string,
    private _customerId: string,
    private _paymentMethodId: string | null,
    private _description: string | null,
    private _metadata: Record<string, unknown> | null,
    private _createdAt: Date,
    private _updatedAt: Date,
  ) {}

  static create(
    amount: Money,
    merchantId: string,
    customerId: string,
    paymentMethodId: string | null,
    description?: string,
    metadata?: Record<string, unknown>,
  ): Transaction {
    if (amount.isZero()) {
      throw new InvalidTransactionError('', 'Transaction amount cannot be zero')
    }
    const now = new Date()
    return new Transaction(
      crypto.randomUUID(),
      amount,
      TransactionStatus.PENDING,
      TransactionType.PAYMENT,
      merchantId,
      customerId,
      paymentMethodId ?? null,
      description ?? null,
      metadata ?? null,
      now,
      now,
    )
  }

  static reconstitute(
    id: string,
    amount: Money,
    status: TransactionStatus,
    type: TransactionType,
    merchantId: string,
    customerId: string,
    paymentMethodId: string | null,
    description: string | null,
    metadata: Record<string, unknown> | null,
    createdAt: Date,
    updatedAt: Date,
  ): Transaction {
    return new Transaction(
      id,
      amount,
      status,
      type,
      merchantId,
      customerId,
      paymentMethodId,
      description,
      metadata,
      createdAt,
      updatedAt,
    )
  }

  get id(): string {
    return this._id
  }
  get amount(): Money {
    return this._amount
  }
  get currency(): Currency {
    return this._amount.currency
  }
  get status(): TransactionStatus {
    return this._status
  }
  get type(): TransactionType {
    return this._type
  }
  get merchantId(): string {
    return this._merchantId
  }
  get customerId(): string {
    return this._customerId
  }
  get paymentMethodId(): string | null {
    return this._paymentMethodId
  }
  get description(): string | null {
    return this._description
  }
  get metadata(): Record<string, unknown> | null {
    return this._metadata
  }
  get createdAt(): Date {
    return this._createdAt
  }
  get updatedAt(): Date {
    return this._updatedAt
  }

  startProcessing(): void {
    this.transitionTo(TransactionStatus.PROCESSING)
  }

  succeed(): void {
    this.transitionTo(TransactionStatus.SUCCEEDED)
  }

  fail(): void {
    this.transitionTo(TransactionStatus.FAILED)
  }

  cancel(): void {
    this.transitionTo(TransactionStatus.CANCELED)
  }

  isFinalized(): boolean {
    return (
      this._status === TransactionStatus.SUCCEEDED ||
      this._status === TransactionStatus.FAILED ||
      this._status === TransactionStatus.CANCELED
    )
  }

  canBeRefunded(): boolean {
    return this._status === TransactionStatus.SUCCEEDED
  }

  private transitionTo(newStatus: TransactionStatus): void {
    const allowed = VALID_TRANSITIONS[this._status]
    if (!allowed.includes(newStatus)) {
      throw new InvalidTransactionStatusTransitionError(this._status, newStatus)
    }
    this._status = newStatus
    this._updatedAt = new Date()
  }
}
