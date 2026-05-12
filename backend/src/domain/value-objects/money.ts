export enum Currency {
  USD = 'USD',
  EUR = 'EUR',
  GBP = 'GBP',
  MXN = 'MXN',
  BRL = 'BRL',
  COP = 'COP',
  ARS = 'ARS',
  CLP = 'CLP',
}

const CURRENCY_DECIMALS: Record<Currency, number> = {
  [Currency.USD]: 2,
  [Currency.EUR]: 2,
  [Currency.GBP]: 2,
  [Currency.MXN]: 2,
  [Currency.BRL]: 2,
  [Currency.COP]: 0,
  [Currency.ARS]: 2,
  [Currency.CLP]: 0,
}

export class Money {
  private readonly _amount: bigint
  private readonly _currency: Currency

  private constructor(amount: bigint, currency: Currency) {
    this._amount = amount
    this._currency = currency
  }

  static fromDecimal(value: number, currency: Currency): Money {
    if (!Number.isFinite(value)) {
      throw new MoneyInvalidError('Amount must be a finite number')
    }
    const decimals = CURRENCY_DECIMALS[currency]
    const factor = BigInt(10 ** decimals)
    const amount = BigInt(Math.round(value * Number(factor)))
    return new Money(amount, currency)
  }

  static fromCents(cents: number | bigint, currency: Currency): Money {
    if (typeof cents === 'number' && !Number.isInteger(cents)) {
      throw new MoneyInvalidError('Cents must be an integer')
    }
    const amount = BigInt(cents)
    if (amount < 0n) {
      throw new MoneyInvalidError('Amount cannot be negative')
    }
    return new Money(amount, currency)
  }

  static zero(currency: Currency): Money {
    return new Money(0n, currency)
  }

  get amount(): bigint {
    return this._amount
  }

  get currency(): Currency {
    return this._currency
  }

  add(other: Money): Money {
    this.assertSameCurrency(other)
    return new Money(this._amount + other._amount, this._currency)
  }

  subtract(other: Money): Money {
    this.assertSameCurrency(other)
    const result = this._amount - other._amount
    if (result < 0n) {
      throw new MoneyInvalidError('Subtraction would result in negative amount')
    }
    return new Money(result, this._currency)
  }

  multiply(factor: number): Money {
    if (!Number.isFinite(factor) || factor < 0) {
      throw new MoneyInvalidError('Factor must be a non-negative finite number')
    }
    const result = (this._amount * BigInt(Math.round(factor * 100))) / 100n
    return new Money(result, this._currency)
  }

  isGreaterThan(other: Money): boolean {
    this.assertSameCurrency(other)
    return this._amount > other._amount
  }

  isLessThan(other: Money): boolean {
    this.assertSameCurrency(other)
    return this._amount < other._amount
  }

  isGreaterThanOrEqual(other: Money): boolean {
    this.assertSameCurrency(other)
    return this._amount >= other._amount
  }

  isZero(): boolean {
    return this._amount === 0n
  }

  toDecimal(): number {
    const decimals = CURRENCY_DECIMALS[this._currency]
    const factor = BigInt(10 ** decimals)
    const integerPart = this._amount / factor
    const fractionalPart = this._amount % factor
    return Number(integerPart) + Number(fractionalPart) / Number(factor)
  }

  toCents(): bigint {
    return this._amount
  }

  equals(other: Money): boolean {
    return this._amount === other._amount && this._currency === other._currency
  }

  private assertSameCurrency(other: Money): void {
    if (this._currency !== other._currency) {
      throw new MoneyCurrencyMismatchError(this._currency, other._currency)
    }
  }
}

export class MoneyInvalidError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'MoneyInvalidError'
  }
}

export class MoneyCurrencyMismatchError extends Error {
  constructor(from: Currency, to: Currency) {
    super(`Currency mismatch: cannot operate on ${from} and ${to}`)
    this.name = 'MoneyCurrencyMismatchError'
  }
}
