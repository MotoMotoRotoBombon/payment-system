import type { Currency } from '../value-objects/index.js'
import { Money } from '../value-objects/index.js'
import { InsufficientFundsError } from '../errors/index.js'

export class Wallet {
  private constructor(
    private _id: string,
    private _balance: Money,
    private _merchantId: string,
    private _createdAt: Date,
    private _updatedAt: Date,
  ) {}

  static create(merchantId: string, currency: Currency): Wallet {
    const now = new Date()
    return new Wallet(crypto.randomUUID(), Money.zero(currency), merchantId, now, now)
  }

  static reconstitute(
    id: string,
    balance: Money,
    merchantId: string,
    createdAt: Date,
    updatedAt: Date,
  ): Wallet {
    return new Wallet(id, balance, merchantId, createdAt, updatedAt)
  }

  get id(): string {
    return this._id
  }
  get balance(): Money {
    return this._balance
  }
  get merchantId(): string {
    return this._merchantId
  }
  get currency(): Currency {
    return this._balance.currency
  }
  get createdAt(): Date {
    return this._createdAt
  }
  get updatedAt(): Date {
    return this._updatedAt
  }

  credit(amount: Money): void {
    this.assertSameCurrency(amount)
    this._balance = this._balance.add(amount)
    this._updatedAt = new Date()
  }

  debit(amount: Money): void {
    this.assertSameCurrency(amount)
    if (amount.isGreaterThan(this._balance)) {
      throw new InsufficientFundsError(
        this._id,
        amount.toDecimal().toString(),
        this._balance.toDecimal().toString(),
      )
    }
    this._balance = this._balance.subtract(amount)
    this._updatedAt = new Date()
  }

  private assertSameCurrency(amount: Money): void {
    if (this._balance.currency !== amount.currency) {
      throw new InsufficientFundsError(this._id, amount.toDecimal().toString(), '0')
    }
  }
}
