export interface WebhookEndpointOutput {
  id: string
  url: string
  events: string[]
  secret: string
  isActive: boolean
  merchantId: string
  createdAt: string
  updatedAt: string
}

export interface RegisterWebhookInput {
  merchantId: string
  url: string
  events: string[]
}
