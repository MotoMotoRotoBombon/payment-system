import type { WalletRepository } from '../../../domain/repositories/index.js'
import type { WalletOutput } from '../../dtos/index.js'
import type { Currency } from '../../../domain/value-objects/index.js'
import type { Wallet } from '../../../domain/entities/index.js'
import { ResourceNotFoundError } from '../../../domain/errors/index.js'

export class GetWalletBalanceUseCase {
  constructor(private readonly walletRepo: WalletRepository) {}

  async execute(merchantId: string, currency?: Currency): Promise<WalletOutput> {
    if (currency !== undefined) {
      const wallet = await this.walletRepo.findByMerchantAndCurrency(merchantId, currency)
      if (!wallet) {
        throw new ResourceNotFoundError('Wallet', `${merchantId}-${currency}`)
      }
      return mapToOutput(wallet)
    }

    const wallets = await this.walletRepo.findByMerchant(merchantId)
    if (wallets.length === 0) {
      throw new ResourceNotFoundError('Wallet', merchantId)
    }
    const wallet = wallets[0]
    if (!wallet) {
      throw new ResourceNotFoundError('Wallet', merchantId)
    }
    return mapToOutput(wallet)
  }
}

function mapToOutput(wallet: Wallet): WalletOutput {
  return {
    id: wallet.id,
    balance: wallet.balance.toDecimal(),
    currency: wallet.balance.currency,
    merchantId: wallet.merchantId,
    createdAt: wallet.createdAt.toISOString(),
    updatedAt: wallet.updatedAt.toISOString(),
  }
}
