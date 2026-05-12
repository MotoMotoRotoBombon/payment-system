export enum WebhookDeliveryStatus {
  PENDING = 'PENDING',
  SUCCESS = 'SUCCESS',
  FAILED = 'FAILED',
  RETRYING = 'RETRYING',
}

export class WebhookEndpoint {
  private constructor(
    private _id: string,
    private _url: string,
    private _events: string[],
    private _secret: string,
    private _isActive: boolean,
    private _merchantId: string,
    private _createdAt: Date,
    private _updatedAt: Date,
  ) {}

  static create(url: string, events: string[], merchantId: string): WebhookEndpoint {
    const now = new Date()
    return new WebhookEndpoint(
      crypto.randomUUID(),
      url,
      events,
      crypto.randomUUID(),
      true,
      merchantId,
      now,
      now,
    )
  }

  static reconstitute(
    id: string,
    url: string,
    events: string[],
    secret: string,
    isActive: boolean,
    merchantId: string,
    createdAt: Date,
    updatedAt: Date,
  ): WebhookEndpoint {
    return new WebhookEndpoint(id, url, events, secret, isActive, merchantId, createdAt, updatedAt)
  }

  get id(): string {
    return this._id
  }
  get url(): string {
    return this._url
  }
  get events(): string[] {
    return [...this._events]
  }
  get secret(): string {
    return this._secret
  }
  get isActive(): boolean {
    return this._isActive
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

  deactivate(): void {
    this._isActive = false
    this._updatedAt = new Date()
  }

  activate(): void {
    this._isActive = true
    this._updatedAt = new Date()
  }

  updateUrl(url: string): void {
    this._url = url
    this._updatedAt = new Date()
  }

  updateEvents(events: string[]): void {
    this._events = events
    this._updatedAt = new Date()
  }

  rotateSecret(): void {
    this._secret = crypto.randomUUID()
    this._updatedAt = new Date()
  }

  listensFor(event: string): boolean {
    return this._events.includes(event)
  }
}

export class WebhookDelivery {
  private constructor(
    private _id: string,
    private _event: string,
    private _payload: Record<string, unknown>,
    private _status: WebhookDeliveryStatus,
    private _attempts: number,
    private _lastAttemptAt: Date | null,
    private _nextRetryAt: Date | null,
    private _endpointId: string,
    private _createdAt: Date,
    private _updatedAt: Date,
  ) {}

  static create(
    event: string,
    payload: Record<string, unknown>,
    endpointId: string,
  ): WebhookDelivery {
    const now = new Date()
    return new WebhookDelivery(
      crypto.randomUUID(),
      event,
      payload,
      WebhookDeliveryStatus.PENDING,
      0,
      null,
      null,
      endpointId,
      now,
      now,
    )
  }

  static reconstitute(
    id: string,
    event: string,
    payload: Record<string, unknown>,
    status: WebhookDeliveryStatus,
    attempts: number,
    lastAttemptAt: Date | null,
    nextRetryAt: Date | null,
    endpointId: string,
    createdAt: Date,
    updatedAt: Date,
  ): WebhookDelivery {
    return new WebhookDelivery(
      id,
      event,
      payload,
      status,
      attempts,
      lastAttemptAt,
      nextRetryAt,
      endpointId,
      createdAt,
      updatedAt,
    )
  }

  get id(): string {
    return this._id
  }
  get event(): string {
    return this._event
  }
  get payload(): Record<string, unknown> {
    return this._payload
  }
  get status(): WebhookDeliveryStatus {
    return this._status
  }
  get attempts(): number {
    return this._attempts
  }
  get lastAttemptAt(): Date | null {
    return this._lastAttemptAt
  }
  get nextRetryAt(): Date | null {
    return this._nextRetryAt
  }
  get endpointId(): string {
    return this._endpointId
  }
  get createdAt(): Date {
    return this._createdAt
  }
  get updatedAt(): Date {
    return this._updatedAt
  }

  markSuccess(): void {
    this._status = WebhookDeliveryStatus.SUCCESS
    this._attempts += 1
    this._lastAttemptAt = new Date()
    this._nextRetryAt = null
    this._updatedAt = new Date()
  }

  markFailed(): void {
    this._attempts += 1
    this._lastAttemptAt = new Date()

    if (this._attempts >= 5) {
      this._status = WebhookDeliveryStatus.FAILED
      this._nextRetryAt = null
    } else {
      this._status = WebhookDeliveryStatus.RETRYING
      this._nextRetryAt = this.calculateNextRetry()
    }
    this._updatedAt = new Date()
  }

  canRetry(): boolean {
    return (
      (this._status === WebhookDeliveryStatus.PENDING ||
        this._status === WebhookDeliveryStatus.RETRYING) &&
      this._attempts < 5
    )
  }

  private calculateNextRetry(): Date {
    const backoffMs = Math.pow(2, this._attempts) * 1000
    return new Date(Date.now() + backoffMs)
  }
}
