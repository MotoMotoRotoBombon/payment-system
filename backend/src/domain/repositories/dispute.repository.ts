import type { Dispute, DisputeStatus } from '../entities/index.js'

export interface DisputeRepository {
  findById(id: string): Promise<Dispute | null>
  findByTransaction(transactionId: string): Promise<Dispute[]>
  findByMerchant(merchantId: string, filter?: DisputeFilter): Promise<Dispute[]>
  save(dispute: Dispute): Promise<Dispute>
  update(dispute: Dispute): Promise<Dispute>
}

export interface DisputeFilter {
  status?: DisputeStatus
  limit?: number
  offset?: number
}
