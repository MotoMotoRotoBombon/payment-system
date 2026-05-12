import type { Money } from '../value-objects/index.js'

export enum PayoutStatus {
  PENDING = 'PENDING',
  PROCESSING = 'PROCESSING',
  SUCCEEDED = 'SUCCEEDED',
  FAILED = 'FAILED',
  CANCELED = 'CANCELED',
}

export class Payout {
  private constructor(
    private _id: string,
    private _amount: Money,
    private _status: PayoutStatus,
    private _walletId: string,
    private _createdAt: Date,
    private _updatedAt: Date,
  ) {}

  static create(amount: Money, walletId: string): Payout {
    const now = new Date()
    return new Payout(crypto.randomUUID(), amount, PayoutStatus.PENDING, walletId, now, now)
  }

  static reconstitute(
    id: string,
    amount: Money,
    status: PayoutStatus,
    walletId: string,
    createdAt: Date,
    updatedAt: Date,
  ): Payout {
    return new Payout(id, amount, status, walletId, createdAt, updatedAt)
  }

  get id(): string {
    return this._id
  }
  get amount(): Money {
    return this._amount
  }
  get status(): PayoutStatus {
    return this._status
  }
  get walletId(): string {
    return this._walletId
  }
  get createdAt(): Date {
    return this._createdAt
  }
  get updatedAt(): Date {
    return this._updatedAt
  }

  startProcessing(): void {
    this.assertStatus(PayoutStatus.PENDING)
    this._status = PayoutStatus.PROCESSING
    this._updatedAt = new Date()
  }

  succeed(): void {
    this.assertStatus(PayoutStatus.PROCESSING)
    this._status = PayoutStatus.SUCCEEDED
    this._updatedAt = new Date()
  }

  fail(): void {
    this.assertStatus(PayoutStatus.PROCESSING)
    this._status = PayoutStatus.FAILED
    this._updatedAt = new Date()
  }

  cancel(): void {
    this.assertStatus(PayoutStatus.PENDING)
    this._status = PayoutStatus.CANCELED
    this._updatedAt = new Date()
  }

  isFinalized(): boolean {
    return (
      this._status === PayoutStatus.SUCCEEDED ||
      this._status === PayoutStatus.FAILED ||
      this._status === PayoutStatus.CANCELED
    )
  }

  private assertStatus(expected: PayoutStatus): void {
    if (this._status !== expected) {
      throw new Error(`Payout must be in ${expected} status, current: ${this._status}`)
    }
  }
}
