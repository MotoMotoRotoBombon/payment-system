import type {
  DisputeRepository,
  TransactionRepository,
} from '../../../domain/repositories/index.js'
import type {
  DisputeOutput,
  OpenDisputeInput,
  SubmitEvidenceInput,
  ResolveDisputeInput,
} from '../../dtos/index.js'
import { Dispute } from '../../../domain/entities/index.js'
import { ResourceNotFoundError } from '../../../domain/errors/index.js'
import { disputeSchemas, formatZodError } from '../../../shared/validators/index.js'

export class OpenDisputeUseCase {
  constructor(
    private readonly disputeRepo: DisputeRepository,
    private readonly transactionRepo: TransactionRepository,
  ) {}

  async execute(input: OpenDisputeInput): Promise<DisputeOutput> {
    const parsed = disputeSchemas.open.safeParse(input)
    if (!parsed.success) {
      throw formatZodError(parsed.error)
    }

    const transaction = await this.transactionRepo.findById(parsed.data.transactionId)
    if (!transaction) {
      throw new ResourceNotFoundError('Transaction', parsed.data.transactionId)
    }

    const dispute = Dispute.create(parsed.data.reason, parsed.data.transactionId)
    const saved = await this.disputeRepo.save(dispute)
    return mapToOutput(saved)
  }
}

export class SubmitDisputeEvidenceUseCase {
  constructor(private readonly disputeRepo: DisputeRepository) {}

  async execute(input: SubmitEvidenceInput): Promise<DisputeOutput> {
    const parsed = disputeSchemas.submitEvidence.safeParse(input)
    if (!parsed.success) {
      throw formatZodError(parsed.error)
    }

    const dispute = await this.disputeRepo.findById(parsed.data.disputeId)
    if (!dispute) {
      throw new ResourceNotFoundError('Dispute', parsed.data.disputeId)
    }

    dispute.submitEvidence(parsed.data.evidence)
    const updated = await this.disputeRepo.update(dispute)
    return mapToOutput(updated)
  }
}

export class ResolveDisputeUseCase {
  constructor(private readonly disputeRepo: DisputeRepository) {}

  async execute(input: ResolveDisputeInput): Promise<DisputeOutput> {
    const parsed = disputeSchemas.resolve.safeParse(input)
    if (!parsed.success) {
      throw formatZodError(parsed.error)
    }

    const dispute = await this.disputeRepo.findById(parsed.data.disputeId)
    if (!dispute) {
      throw new ResourceNotFoundError('Dispute', parsed.data.disputeId)
    }

    if (parsed.data.resolution === 'won') {
      dispute.resolveWon()
    } else {
      dispute.resolveLost()
    }

    const updated = await this.disputeRepo.update(dispute)
    return mapToOutput(updated)
  }
}

function mapToOutput(dispute: Dispute): DisputeOutput {
  return {
    id: dispute.id,
    reason: dispute.reason,
    status: dispute.status,
    evidence: dispute.evidence,
    transactionId: dispute.transactionId,
    resolvedAt: dispute.resolvedAt?.toISOString() ?? null,
    createdAt: dispute.createdAt.toISOString(),
    updatedAt: dispute.updatedAt.toISOString(),
  }
}
