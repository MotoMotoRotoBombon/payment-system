import type { MerchantRepository } from '../../../domain/repositories/index.js'
import type { MerchantOutput, CreateMerchantInput } from '../../dtos/index.js'
import { Merchant } from '../../../domain/entities/index.js'
import { DuplicateResourceError } from '../../../domain/errors/index.js'
import { merchantSchemas, formatZodError } from '../../../shared/validators/index.js'

export class CreateMerchantUseCase {
  constructor(private readonly merchantRepo: MerchantRepository) {}

  async execute(input: CreateMerchantInput): Promise<MerchantOutput> {
    const parsed = merchantSchemas.create.safeParse(input)
    if (!parsed.success) {
      throw formatZodError(parsed.error)
    }

    const existing = await this.merchantRepo.findByEmail(parsed.data.email)
    if (existing) {
      throw new DuplicateResourceError('Merchant', 'email', parsed.data.email)
    }

    const merchant = Merchant.create(parsed.data.name, parsed.data.email)
    const saved = await this.merchantRepo.save(merchant)
    return mapToOutput(saved)
  }
}

function mapToOutput(merchant: Merchant): MerchantOutput {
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
