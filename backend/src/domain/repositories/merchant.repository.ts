import type { Merchant, MerchantStatus } from '../entities/index.js'

export interface MerchantRepository {
  findById(id: string): Promise<Merchant | null>
  findByEmail(email: string): Promise<Merchant | null>
  findByApiKey(apiKey: string): Promise<Merchant | null>
  findAll(filter?: { status?: MerchantStatus }): Promise<Merchant[]>
  save(merchant: Merchant): Promise<Merchant>
  update(merchant: Merchant): Promise<Merchant>
  delete(id: string): Promise<void>
}
