import { DisputeAlreadyResolvedError } from '../errors/index.js'

export enum DisputeStatus {
  OPEN = 'OPEN',
  UNDER_REVIEW = 'UNDER_REVIEW',
  EVIDENCE_SUBMITTED = 'EVIDENCE_SUBMITTED',
  RESOLVED_WON = 'RESOLVED_WON',
  RESOLVED_LOST = 'RESOLVED_LOST',
  EXPIRED = 'EXPIRED',
}

export class Dispute {
  private constructor(
    private _id: string,
    private _reason: string,
    private _status: DisputeStatus,
    private _evidence: Record<string, unknown> | null,
    private _transactionId: string,
    private _resolvedAt: Date | null,
    private _createdAt: Date,
    private _updatedAt: Date,
  ) {}

  static create(reason: string, transactionId: string): Dispute {
    const now = new Date()
    return new Dispute(
      crypto.randomUUID(),
      reason,
      DisputeStatus.OPEN,
      null,
      transactionId,
      null,
      now,
      now,
    )
  }

  static reconstitute(
    id: string,
    reason: string,
    status: DisputeStatus,
    evidence: Record<string, unknown> | null,
    transactionId: string,
    resolvedAt: Date | null,
    createdAt: Date,
    updatedAt: Date,
  ): Dispute {
    return new Dispute(
      id,
      reason,
      status,
      evidence,
      transactionId,
      resolvedAt,
      createdAt,
      updatedAt,
    )
  }

  get id(): string {
    return this._id
  }
  get reason(): string {
    return this._reason
  }
  get status(): DisputeStatus {
    return this._status
  }
  get evidence(): Record<string, unknown> | null {
    return this._evidence
  }
  get transactionId(): string {
    return this._transactionId
  }
  get resolvedAt(): Date | null {
    return this._resolvedAt
  }
  get createdAt(): Date {
    return this._createdAt
  }
  get updatedAt(): Date {
    return this._updatedAt
  }

  startReview(): void {
    this.assertNotResolved()
    this.assertStatus(DisputeStatus.OPEN)
    this._status = DisputeStatus.UNDER_REVIEW
    this._updatedAt = new Date()
  }

  submitEvidence(evidence: Record<string, unknown>): void {
    this.assertNotResolved()
    this.assertStatus(DisputeStatus.UNDER_REVIEW)
    this._evidence = evidence
    this._status = DisputeStatus.EVIDENCE_SUBMITTED
    this._updatedAt = new Date()
  }

  resolveWon(): void {
    this.assertNotResolved()
    this._status = DisputeStatus.RESOLVED_WON
    this._resolvedAt = new Date()
    this._updatedAt = new Date()
  }

  resolveLost(): void {
    this.assertNotResolved()
    this._status = DisputeStatus.RESOLVED_LOST
    this._resolvedAt = new Date()
    this._updatedAt = new Date()
  }

  expire(): void {
    this.assertNotResolved()
    this._status = DisputeStatus.EXPIRED
    this._updatedAt = new Date()
  }

  isResolved(): boolean {
    return (
      this._status === DisputeStatus.RESOLVED_WON ||
      this._status === DisputeStatus.RESOLVED_LOST ||
      this._status === DisputeStatus.EXPIRED
    )
  }

  private assertNotResolved(): void {
    if (this.isResolved()) {
      throw new DisputeAlreadyResolvedError(this._id)
    }
  }

  private assertStatus(expected: DisputeStatus): void {
    if (this._status !== expected) {
      throw new Error(`Dispute must be in ${expected} status, current: ${this._status}`)
    }
  }
}
