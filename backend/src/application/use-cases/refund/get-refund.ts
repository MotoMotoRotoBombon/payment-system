import type { RefundRepository } from '../../../domain/repositories/index.js'
import type { RefundOutput } from '../../dtos/index.js'
import { ResourceNotFoundError } from '../../../domain/errors/index.js'

export class GetRefundUseCase {
  constructor(private readonly refundRepo: RefundRepository) {}

  async execute(id: string): Promise<RefundOutput> {
    const refund = await this.refundRepo.findById(id)
    if (!refund) {
      throw new ResourceNotFoundError('Refund', id)
    }
    return {
      id: refund.id,
      amount: refund.amount.toDecimal(),
      currency: refund.amount.currency,
      status: refund.status,
      reason: refund.reason,
      transactionId: refund.transactionId,
      isPartial: refund.isPartial(),
      createdAt: refund.createdAt.toISOString(),
      updatedAt: refund.updatedAt.toISOString(),
    }
  }
}
