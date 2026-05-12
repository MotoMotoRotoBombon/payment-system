import { Email } from '../value-objects/index.js'

export class Customer {
  private constructor(
    private _id: string,
    private _name: string,
    private _email: Email,
    private _merchantId: string,
    private _createdAt: Date,
    private _updatedAt: Date,
  ) {}

  static create(name: string, email: string, merchantId: string): Customer {
    const emailVo = Email.create(email)
    const now = new Date()
    return new Customer(crypto.randomUUID(), name, emailVo, merchantId, now, now)
  }

  static reconstitute(
    id: string,
    name: string,
    email: string,
    merchantId: string,
    createdAt: Date,
    updatedAt: Date,
  ): Customer {
    return new Customer(id, name, Email.create(email), merchantId, createdAt, updatedAt)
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
  get merchantId(): string {
    return this._merchantId
  }
  get createdAt(): Date {
    return this._createdAt
  }
  get updatedAt(): Date {
    return this._updatedAt
  }

  updateName(name: string): void {
    this._name = name
    this._updatedAt = new Date()
  }

  belongsTo(merchantId: string): boolean {
    return this._merchantId === merchantId
  }
}
