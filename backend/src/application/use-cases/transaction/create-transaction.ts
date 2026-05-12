import type {
  TransactionRepository,
  MerchantRepository,
} from '../../../domain/repositories/index.js'
import type { TransactionOutput, CreateTransactionInput } from '../../dtos/index.js'
import { Transaction } from '../../../domain/entities/index.js'
import { Money } from '../../../domain/value-objects/index.js'
import type { Currency } from '../../../domain/value-objects/index.js'
import { ResourceNotFoundError } from '../../../domain/errors/index.js'
import { transactionSchemas, formatZodError } from '../../../shared/validators/index.js'

export class CreateTransactionUseCase {
  constructor(
    private readonly transactionRepo: TransactionRepository,
    private readonly merchantRepo: MerchantRepository,
  ) {}

  async execute(input: CreateTransactionInput): Promise<TransactionOutput> {
    const parsed = transactionSchemas.create.safeParse(input)
    if (!parsed.success) {
      throw formatZodError(parsed.error)
    }

    const merchant = await this.merchantRepo.findById(parsed.data.merchantId)
    if (!merchant) {
      throw new ResourceNotFoundError('Merchant', parsed.data.merchantId)
    }

    merchant.assertCanProcessPayments()

    const amount = Money.fromDecimal(parsed.data.amount, parsed.data.currency as Currency)
    const transaction = Transaction.create(
      amount,
      parsed.data.merchantId,
      parsed.data.customerId,
      parsed.data.paymentMethodId ?? null,
      parsed.data.description,
      parsed.data.metadata,
    )

    transaction.startProcessing()

    const saved = await this.transactionRepo.save(transaction)
    return mapToOutput(saved)
  }
}

function mapToOutput(transaction: Transaction): TransactionOutput {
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
