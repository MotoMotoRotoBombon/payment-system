import { Email } from '../value-objects/index.js'
import { DomainError, MerchantNotActiveError } from '../errors/index.js'

export enum MerchantStatus {
  PENDING = 'PENDING',
  ACTIVE = 'ACTIVE',
  SUSPENDED = 'SUSPENDED',
}

export class Merchant {
  private constructor(
    private _id: string,
    private _name: string,
    private _email: Email,
    private _apiKey: string,
    private _status: MerchantStatus,
    private _createdAt: Date,
    private _updatedAt: Date,
  ) {}

  static create(name: string, email: string): Merchant {
    const emailVo = Email.create(email)
    const now = new Date()
    return new Merchant(
      crypto.randomUUID(),
      name,
      emailVo,
      crypto.randomUUID(),
      MerchantStatus.PENDING,
      now,
      now,
    )
  }

  static reconstitute(
    id: string,
    name: string,
    email: string,
    apiKey: string,
    status: MerchantStatus,
    createdAt: Date,
    updatedAt: Date,
  ): Merchant {
    return new Merchant(id, name, Email.create(email), apiKey, status, createdAt, updatedAt)
  }

  get id(): string {
    return this._id
  }
  get name(): string {
    return this._name
  }
  get email(): Email {
    return this._email
  }
  get apiKey(): string {
    return this._apiKey
  }
  get status(): MerchantStatus {
    return this._status
  }
  get createdAt(): Date {
    return this._createdAt
  }
  get updatedAt(): Date {
    return this._updatedAt
  }

  activate(): void {
    this.assertStatus(MerchantStatus.PENDING, 'Can only activate pending merchants')
    this._status = MerchantStatus.ACTIVE
    this._updatedAt = new Date()
  }

  suspend(): void {
    this.assertStatus(MerchantStatus.ACTIVE, 'Can only suspend active merchants')
    this._status = MerchantStatus.SUSPENDED
    this._updatedAt = new Date()
  }

  reactivate(): void {
    this.assertStatus(MerchantStatus.SUSPENDED, 'Can only reactivate suspended merchants')
    this._status = MerchantStatus.ACTIVE
    this._updatedAt = new Date()
  }

  rotateApiKey(): void {
    this._apiKey = crypto.randomUUID()
    this._updatedAt = new Date()
  }

  isActive(): boolean {
    return this._status === MerchantStatus.ACTIVE
  }

  private assertStatus(expected: MerchantStatus, message: string): void {
    if (this._status !== expected) {
      throw new DomainError(message, 'INVALID_MERCHANT_STATUS')
    }
  }

  canProcessPayments(): boolean {
    return this._status === MerchantStatus.ACTIVE
  }

  assertCanProcessPayments(): void {
    if (!this.canProcessPayments()) {
      throw new MerchantNotActiveError(this._id)
    }
  }
}
