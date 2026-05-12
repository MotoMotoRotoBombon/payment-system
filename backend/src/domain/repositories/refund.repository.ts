import type { Refund, RefundStatus } from '../entities/index.js'

export interface RefundRepository {
  findById(id: string): Promise<Refund | null>
  findByTransaction(transactionId: string): Promise<Refund[]>
  save(refund: Refund): Promise<Refund>
  update(refund: Refund): Promise<Refund>
}

export interface RefundFilter {
  status?: RefundStatus
  limit?: number
  offset?: number
}
