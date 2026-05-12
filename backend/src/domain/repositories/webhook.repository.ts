import type { WebhookEndpoint, WebhookDelivery } from '../entities/index.js'

export interface WebhookEndpointRepository {
  findById(id: string): Promise<WebhookEndpoint | null>
  findByMerchant(merchantId: string): Promise<WebhookEndpoint[]>
  findActiveByMerchantAndEvent(merchantId: string, event: string): Promise<WebhookEndpoint[]>
  save(endpoint: WebhookEndpoint): Promise<WebhookEndpoint>
  update(endpoint: WebhookEndpoint): Promise<WebhookEndpoint>
  delete(id: string): Promise<void>
}

export interface WebhookDeliveryRepository {
  findById(id: string): Promise<WebhookDelivery | null>
  findPendingRetries(): Promise<WebhookDelivery[]>
  save(delivery: WebhookDelivery): Promise<WebhookDelivery>
  update(delivery: WebhookDelivery): Promise<WebhookDelivery>
}
