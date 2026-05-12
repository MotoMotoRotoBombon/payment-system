import type { MerchantRepository } from '../../../domain/repositories/index.js'
import type { MerchantOutput } from '../../dtos/index.js'
import { ResourceNotFoundError } from '../../../domain/errors/index.js'

export class GetMerchantUseCase {
  constructor(private readonly merchantRepo: MerchantRepository) {}

  async execute(id: string): Promise<MerchantOutput> {
    const merchant = await this.merchantRepo.findById(id)
    if (!merchant) {
      throw new ResourceNotFoundError('Merchant', id)
    }
    return {
      id: merchant.id,
      name: merchant.name,
      email: merchant.email.value,
      apiKey: merchant.apiKey,
      status: merchant.status,
      createdAt: merchant.createdAt.toISOString(),
      updatedAt: merchant.updatedAt.toISOString(),
    }
  }
}
