import type { Transaction, TransactionStatus } from '../entities/index.js'

export interface TransactionRepository {
  findById(id: string): Promise<Transaction | null>
  findByMerchant(merchantId: string, filter?: TransactionFilter): Promise<Transaction[]>
  findByCustomer(customerId: string): Promise<Transaction[]>
  save(transaction: Transaction): Promise<Transaction>
  update(transaction: Transaction): Promise<Transaction>
}

export interface TransactionFilter {
  status?: TransactionStatus
  limit?: number
  offset?: number
}
