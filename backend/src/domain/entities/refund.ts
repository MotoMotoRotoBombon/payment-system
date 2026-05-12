import type { Money } from '../value-objects/index.js'
import { RefundExceedsAmountError } from '../errors/index.js'

export enum RefundStatus {
  PENDING = 'PENDING',
  PROCESSING = 'PROCESSING',
  SUCCEEDED = 'SUCCEEDED',
  FAILED = 'FAILED',
  CANCELED = 'CANCELED',
}

export class Refund {
  private constructor(
    private _id: string,
    private _amount: Money,
    private _status: RefundStatus,
    private _reason: string | null,
    private _transactionId: string,
    private _transactionAmount: Money,
    private _createdAt: Date,
    private _updatedAt: Date,
  ) {}

  static create(
    amount: Money,
    transactionId: string,
    transactionAmount: Money,
    reason?: string,
  ): Refund {
    if (amount.isGreaterThan(transactionAmount)) {
      throw new RefundExceedsAmountError(
        amount.toDecimal().toString(),
        transactionAmount.toDecimal().toString(),
      )
    }
    const now = new Date()
    return new Refund(
      crypto.randomUUID(),
      amount,
      RefundStatus.PENDING,
      reason ?? null,
      transactionId,
      transactionAmount,
      now,
      now,
    )
  }

  static reconstitute(
    id: string,
    amount: Money,
    status: RefundStatus,
    reason: string | null,
    transactionId: string,
    transactionAmount: Money,
    createdAt: Date,
    updatedAt: Date,
  ): Refund {
    return new Refund(
      id,
      amount,
      status,
      reason,
      transactionId,
      transactionAmount,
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
  get status(): RefundStatus {
    return this._status
  }
  get reason(): string | null {
    return this._reason
  }
  get transactionId(): string {
    return this._transactionId
  }
  get createdAt(): Date {
    return this._createdAt
  }
  get updatedAt(): Date {
    return this._updatedAt
  }

  isPartial(): boolean {
    return this._amount.isLessThan(this._transactionAmount)
  }

  startProcessing(): void {
    this.assertStatus(RefundStatus.PENDING)
    this._status = RefundStatus.PROCESSING
    this._updatedAt = new Date()
  }

  succeed(): void {
    this.assertStatus(RefundStatus.PROCESSING)
    this._status = RefundStatus.SUCCEEDED
    this._updatedAt = new Date()
  }

  fail(): void {
    this.assertStatus(RefundStatus.PROCESSING)
    this._status = RefundStatus.FAILED
    this._updatedAt = new Date()
  }

  cancel(): void {
    this.assertStatus(RefundStatus.PENDING)
    this._status = RefundStatus.CANCELED
    this._updatedAt = new Date()
  }

  isFinalized(): boolean {
    return (
      this._status === RefundStatus.SUCCEEDED ||
      this._status === RefundStatus.FAILED ||
      this._status === RefundStatus.CANCELED
    )
  }

  private assertStatus(expected: RefundStatus): void {
    if (this._status !== expected) {
      throw new Error(`Cannot perform operation on refund in status ${this._status}`)
    }
  }
}
