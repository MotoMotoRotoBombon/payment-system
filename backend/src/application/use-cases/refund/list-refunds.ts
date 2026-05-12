import type { RefundRepository } from '../../../domain/repositories/index.js'
import type { RefundOutput } from '../../dtos/index.js'

export class ListRefundsUseCase {
  constructor(private readonly refundRepo: RefundRepository) {}

  async execute(transactionId: string): Promise<RefundOutput[]> {
    const refunds = await this.refundRepo.findByTransaction(transactionId)
    return refunds.map((refund) => ({
      id: refund.id,
      amount: refund.amount.toDecimal(),
      currency: refund.amount.currency,
      status: refund.status,
      reason: refund.reason,
      transactionId: refund.transactionId,
      isPartial: refund.isPartial(),
      createdAt: refund.createdAt.toISOString(),
      updatedAt: refund.updatedAt.toISOString(),
    }))
  }
}
