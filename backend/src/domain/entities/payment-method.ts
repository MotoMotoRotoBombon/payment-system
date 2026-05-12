import { InvalidPaymentMethodError } from '../errors/index.js'

export enum PaymentMethodType {
  CARD = 'CARD',
  BANK_TRANSFER = 'BANK_TRANSFER',
  WALLET = 'WALLET',
}

export class PaymentMethod {
  private constructor(
    private _id: string,
    private _type: PaymentMethodType,
    private _tokenizedData: string,
    private _last4: string | null,
    private _brand: string | null,
    private _expirationMonth: number | null,
    private _expirationYear: number | null,
    private _isDefault: boolean,
    private _customerId: string,
    private _createdAt: Date,
    private _updatedAt: Date,
  ) {}

  static createCard(
    tokenizedData: string,
    last4: string,
    brand: string,
    expirationMonth: number,
    expirationYear: number,
    customerId: string,
    isDefault = false,
  ): PaymentMethod {
    PaymentMethod.validateLast4(last4)
    PaymentMethod.validateExpiration(expirationMonth, expirationYear)
    const now = new Date()
    return new PaymentMethod(
      crypto.randomUUID(),
      PaymentMethodType.CARD,
      tokenizedData,
      last4,
      brand,
      expirationMonth,
      expirationYear,
      isDefault,
      customerId,
      now,
      now,
    )
  }

  static createBankTransfer(tokenizedData: string, customerId: string): PaymentMethod {
    const now = new Date()
    return new PaymentMethod(
      crypto.randomUUID(),
      PaymentMethodType.BANK_TRANSFER,
      tokenizedData,
      null,
      null,
      null,
      null,
      false,
      customerId,
      now,
      now,
    )
  }

  static reconstitute(
    id: string,
    type: PaymentMethodType,
    tokenizedData: string,
    last4: string | null,
    brand: string | null,
    expirationMonth: number | null,
    expirationYear: number | null,
    isDefault: boolean,
    customerId: string,
    createdAt: Date,
    updatedAt: Date,
  ): PaymentMethod {
    return new PaymentMethod(
      id,
      type,
      tokenizedData,
      last4,
      brand,
      expirationMonth,
      expirationYear,
      isDefault,
      customerId,
      createdAt,
      updatedAt,
    )
  }

  get id(): string {
    return this._id
  }
  get type(): PaymentMethodType {
    return this._type
  }
  get tokenizedData(): string {
    return this._tokenizedData
  }
  get last4(): string | null {
    return this._last4
  }
  get brand(): string | null {
    return this._brand
  }
  get expirationMonth(): number | null {
    return this._expirationMonth
  }
  get expirationYear(): number | null {
    return this._expirationYear
  }
  get isDefault(): boolean {
    return this._isDefault
  }
  get customerId(): string {
    return this._customerId
  }
  get createdAt(): Date {
    return this._createdAt
  }
  get updatedAt(): Date {
    return this._updatedAt
  }

  setAsDefault(): void {
    this._isDefault = true
    this._updatedAt = new Date()
  }

  unsetDefault(): void {
    this._isDefault = false
    this._updatedAt = new Date()
  }

  isExpired(): boolean {
    if (this._expirationMonth === null || this._expirationYear === null) {
      return false
    }
    const now = new Date()
    return (
      this._expirationYear < now.getFullYear() ||
      (this._expirationYear === now.getFullYear() && this._expirationMonth < now.getMonth() + 1)
    )
  }

  assertCanBeUsed(): void {
    if (this.isExpired()) {
      throw new InvalidPaymentMethodError('Payment method has expired')
    }
  }

  private static validateLast4(last4: string): void {
    if (!/^\d{4}$/.test(last4)) {
      throw new InvalidPaymentMethodError('last4 must be exactly 4 digits')
    }
  }

  private static validateExpiration(month: number, year: number): void {
    if (month < 1 || month > 12) {
      throw new InvalidPaymentMethodError('Expiration month must be between 1 and 12')
    }
    if (year < 2000 || year > 2100) {
      throw new InvalidPaymentMethodError('Expiration year must be between 2000 and 2100')
    }
  }
}
