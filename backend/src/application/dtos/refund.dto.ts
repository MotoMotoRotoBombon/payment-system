export interface RefundOutput {
  id: string
  amount: number
  currency: string
  status: string
  reason: string | null
  transactionId: string
  isPartial: boolean
  createdAt: string
  updatedAt: string
}

export interface CreateRefundInput {
  transactionId: string
  amount: number
  reason?: string
}
