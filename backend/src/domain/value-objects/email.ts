export class Email {
  private static readonly EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  private readonly _value: string

  private constructor(value: string) {
    this._value = value
  }

  static create(value: string): Email {
    const trimmed = value.trim().toLowerCase()
    if (!Email.EMAIL_REGEX.test(trimmed)) {
      throw new EmailInvalidError(trimmed)
    }
    return new Email(trimmed)
  }

  get value(): string {
    return this._value
  }

  equals(other: Email): boolean {
    return this._value === other._value
  }
}

export class EmailInvalidError extends Error {
  constructor(value: string) {
    super(`Invalid email format: "${value}"`)
    this.name = 'EmailInvalidError'
  }
}
