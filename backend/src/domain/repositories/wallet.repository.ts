import type { Wallet } from '../entities/index.js'
import type { Currency } from '../value-objects/index.js'

export interface WalletRepository {
  findById(id: string): Promise<Wallet | null>
  findByMerchantAndCurrency(merchantId: string, currency: Currency): Promise<Wallet | null>
  findByMerchant(merchantId: string): Promise<Wallet[]>
  save(wallet: Wallet): Promise<Wallet>
  update(wallet: Wallet): Promise<Wallet>
}
