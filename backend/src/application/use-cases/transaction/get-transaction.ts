import type { TransactionRepository } from '../../../domain/repositories/index.js'
import type { TransactionOutput } from '../../dtos/index.js'
import { ResourceNotFoundError } from '../../../domain/errors/index.js'

export class GetTransactionUseCase {
  constructor(private readonly transactionRepo: TransactionRepository) {}

  async execute(id: string): Promise<TransactionOutput> {
    const transaction = await this.transactionRepo.findById(id)
    if (!transaction) {
      throw new ResourceNotFoundError('Transaction', id)
    }
    return {
      id: transaction.id,
      amount: transaction.amount.toDecimal(),
      currency: transaction.currency,
      status: transaction.status,
      type: transaction.type,
      merchantId: transaction.merchantId,
      customerId: transaction.customerId,
      paymentMethodId: transaction.paymentMethodId,
      description: transaction.description,
      createdAt: transaction.createdAt.toISOString(),
      updatedAt: transaction.updatedAt.toISOString(),
    }
  }
}
