export interface DisputeOutput {
  id: string
  reason: string
  status: string
  evidence: Record<string, unknown> | null
  transactionId: string
  resolvedAt: string | null
  createdAt: string
  updatedAt: string
}

export interface OpenDisputeInput {
  transactionId: string
  reason: string
}

export interface SubmitEvidenceInput {
  disputeId: string
  evidence: Record<string, unknown>
}

export interface ResolveDisputeInput {
  disputeId: string
  resolution: 'won' | 'lost'
}
