import type { MerchantRepository } from '../../../domain/repositories/index.js'
import type { MerchantOutput } from '../../dtos/index.js'
import { ResourceNotFoundError } from '../../../domain/errors/index.js'
import { merchantSchemas, formatZodError } from '../../../shared/validators/index.js'

export class RotateApiKeyUseCase {
  constructor(private readonly merchantRepo: MerchantRepository) {}

  async execute(merchantId: string): Promise<MerchantOutput> {
    const parsed = merchantSchemas.rotateApiKey.safeParse({ merchantId })
    if (!parsed.success) {
      throw formatZodError(parsed.error)
    }

    const merchant = await this.merchantRepo.findById(merchantId)
    if (!merchant) {
      throw new ResourceNotFoundError('Merchant', merchantId)
    }

    merchant.rotateApiKey()
    const updated = await this.merchantRepo.update(merchant)
    return {
      id: updated.id,
      name: updated.name,
      email: updated.email.value,
      apiKey: updated.apiKey,
      status: updated.status,
      createdAt: updated.createdAt.toISOString(),
      updatedAt: updated.updatedAt.toISOString(),
    }
  }
}
