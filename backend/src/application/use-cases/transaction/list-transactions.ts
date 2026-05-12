import type { TransactionRepository } from '../../../domain/repositories/index.js'
import type { TransactionListOutput } from '../../dtos/index.js'
import type { TransactionStatus } from '../../../domain/entities/index.js'
import { transactionSchemas, formatZodError } from '../../../shared/validators/index.js'

export class ListTransactionsUseCase {
  constructor(private readonly transactionRepo: TransactionRepository) {}

  async execute(
    merchantId: string,
    status?: TransactionStatus,
    limit = 20,
    offset = 0,
  ): Promise<TransactionListOutput> {
    const parsed = transactionSchemas.list.safeParse({
      merchantId,
      status,
      limit,
      offset,
    })
    if (!parsed.success) {
      throw formatZodError(parsed.error)
    }

    const transactions = await this.transactionRepo.findByMerchant(parsed.data.merchantId, {
      status: parsed.data.status as TransactionStatus | undefined,
      limit: parsed.data.limit,
      offset: parsed.data.offset,
    })

    return {
      transactions: transactions.map((t) => ({
        id: t.id,
        amount: t.amount.toDecimal(),
        currency: t.currency,
        status: t.status,
        type: t.type,
        merchantId: t.merchantId,
        customerId: t.customerId,
        paymentMethodId: t.paymentMethodId,
        description: t.description,
        createdAt: t.createdAt.toISOString(),
        updatedAt: t.updatedAt.toISOString(),
      })),
      total: transactions.length,
      limit: parsed.data.limit,
      offset: parsed.data.offset,
    }
  }
}
