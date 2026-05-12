export interface TransactionOutput {
  id: string
  amount: number
  currency: string
  status: string
  type: string
  merchantId: string
  customerId: string
  paymentMethodId: string | null
  description: string | null
  createdAt: string
  updatedAt: string
}

export interface CreateTransactionInput {
  merchantId: string
  customerId: string
  paymentMethodId?: string
  amount: number
  currency: string
  description?: string
  metadata?: Record<string, unknown>
}

export interface TransactionListOutput {
  transactions: TransactionOutput[]
  total: number
  limit: number
  offset: number
}
