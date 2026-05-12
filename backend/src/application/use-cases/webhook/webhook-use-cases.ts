import type { WebhookEndpointRepository } from '../../../domain/repositories/index.js'
import type { WebhookEndpointOutput, RegisterWebhookInput } from '../../dtos/index.js'
import { WebhookEndpoint } from '../../../domain/entities/index.js'
import { ResourceNotFoundError } from '../../../domain/errors/index.js'
import { webhookSchemas, formatZodError } from '../../../shared/validators/index.js'

export class RegisterWebhookUseCase {
  constructor(private readonly webhookRepo: WebhookEndpointRepository) {}

  async execute(input: RegisterWebhookInput): Promise<WebhookEndpointOutput> {
    const parsed = webhookSchemas.register.safeParse(input)
    if (!parsed.success) {
      throw formatZodError(parsed.error)
    }

    const endpoint = WebhookEndpoint.create(
      parsed.data.url,
      parsed.data.events,
      parsed.data.merchantId,
    )
    const saved = await this.webhookRepo.save(endpoint)
    return mapToOutput(saved)
  }
}

export class DeleteWebhookUseCase {
  constructor(private readonly webhookRepo: WebhookEndpointRepository) {}

  async execute(endpointId: string): Promise<void> {
    const endpoint = await this.webhookRepo.findById(endpointId)
    if (!endpoint) {
      throw new ResourceNotFoundError('WebhookEndpoint', endpointId)
    }
    await this.webhookRepo.delete(endpointId)
  }
}

export class ListWebhooksUseCase {
  constructor(private readonly webhookRepo: WebhookEndpointRepository) {}

  async execute(merchantId: string): Promise<WebhookEndpointOutput[]> {
    const endpoints = await this.webhookRepo.findByMerchant(merchantId)
    return endpoints.map(mapToOutput)
  }
}

function mapToOutput(endpoint: WebhookEndpoint): WebhookEndpointOutput {
  return {
    id: endpoint.id,
    url: endpoint.url,
    events: endpoint.events,
    secret: endpoint.secret,
    isActive: endpoint.isActive,
    merchantId: endpoint.merchantId,
    createdAt: endpoint.createdAt.toISOString(),
    updatedAt: endpoint.updatedAt.toISOString(),
  }
}
