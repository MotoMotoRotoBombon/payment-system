import type { RefundRepository, TransactionRepository } from '../../../domain/repositories/index.js'
import type { RefundOutput, CreateRefundInput } from '../../dtos/index.js'
import { Refund } from '../../../domain/entities/index.js'
import { Money } from '../../../domain/value-objects/index.js'
import { ResourceNotFoundError } from '../../../domain/errors/index.js'
import { refundSchemas, formatZodError } from '../../../shared/validators/index.js'

export class CreateRefundUseCase {
  constructor(
    private readonly refundRepo: RefundRepository,
    private readonly transactionRepo: TransactionRepository,
  ) {}

  async execute(input: CreateRefundInput): Promise<RefundOutput> {
    const parsed = refundSchemas.create.safeParse(input)
    if (!parsed.success) {
      throw formatZodError(parsed.error)
    }

    const transaction = await this.transactionRepo.findById(parsed.data.transactionId)
    if (!transaction) {
      throw new ResourceNotFoundError('Transaction', parsed.data.transactionId)
    }

    if (!transaction.canBeRefunded()) {
      throw new ResourceNotFoundError('Transaction', parsed.data.transactionId)
    }

    const refundAmount = Money.fromDecimal(parsed.data.amount, transaction.currency)
    const refund = Refund.create(
      refundAmount,
      transaction.id,
      transaction.amount,
      parsed.data.reason ?? undefined,
    )

    const saved = await this.refundRepo.save(refund)
    return mapToOutput(saved)
  }
}

function mapToOutput(refund: Refund): RefundOutput {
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
