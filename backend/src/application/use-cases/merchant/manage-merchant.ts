import type { MerchantRepository } from '../../../domain/repositories/index.js'
import type { MerchantOutput, MerchantListOutput } from '../../dtos/index.js'
import { ResourceNotFoundError } from '../../../domain/errors/index.js'
import { merchantSchemas, formatZodError } from '../../../shared/validators/index.js'

export class ActivateMerchantUseCase {
  constructor(private readonly merchantRepo: MerchantRepository) {}

  async execute(merchantId: string): Promise<MerchantOutput> {
    const parsed = merchantSchemas.activate.safeParse({ merchantId })
    if (!parsed.success) {
      throw formatZodError(parsed.error)
    }

    const merchant = await this.merchantRepo.findById(merchantId)
    if (!merchant) {
      throw new ResourceNotFoundError('Merchant', merchantId)
    }

    merchant.activate()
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

export class SuspendMerchantUseCase {
  constructor(private readonly merchantRepo: MerchantRepository) {}

  async execute(merchantId: string): Promise<MerchantOutput> {
    const parsed = merchantSchemas.suspend.safeParse({ merchantId })
    if (!parsed.success) {
      throw formatZodError(parsed.error)
    }

    const merchant = await this.merchantRepo.findById(merchantId)
    if (!merchant) {
      throw new ResourceNotFoundError('Merchant', merchantId)
    }

    merchant.suspend()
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

export class ListMerchantsUseCase {
  constructor(private readonly merchantRepo: MerchantRepository) {}

  async execute(status?: MerchantStatus): Promise<MerchantListOutput> {
    const merchants = await this.merchantRepo.findAll(status !== undefined ? { status } : undefined)
    return {
      merchants: merchants.map((m) => ({
        id: m.id,
        name: m.name,
        email: m.email.value,
        apiKey: m.apiKey,
        status: m.status,
        createdAt: m.createdAt.toISOString(),
        updatedAt: m.updatedAt.toISOString(),
      })),
      total: merchants.length,
    }
  }
}

import type { MerchantStatus } from '../../../domain/entities/index.js'
