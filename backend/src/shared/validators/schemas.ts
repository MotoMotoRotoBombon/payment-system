import { z } from 'zod'

export const merchantSchemas = {
  create: z.object({
    name: z.string().min(2).max(100),
    email: z.string().email(),
  }),
  activate: z.object({
    merchantId: z.string().uuid(),
  }),
  suspend: z.object({
    merchantId: z.string().uuid(),
  }),
  rotateApiKey: z.object({
    merchantId: z.string().uuid(),
  }),
} as const

export const transactionSchemas = {
  create: z.object({
    merchantId: z.string().uuid(),
    customerId: z.string().uuid(),
    paymentMethodId: z.string().uuid().optional(),
    amount: z.number().positive(),
    currency: z.enum(['USD', 'EUR', 'GBP', 'MXN', 'BRL', 'COP', 'ARS', 'CLP']),
    description: z.string().max(500).optional(),
    metadata: z.record(z.string(), z.unknown()).optional(),
  }),
  list: z.object({
    merchantId: z.string().uuid(),
    status: z.enum(['PENDING', 'PROCESSING', 'SUCCEEDED', 'FAILED', 'CANCELED']).optional(),
    limit: z.coerce.number().int().min(1).max(100).default(20),
    offset: z.coerce.number().int().min(0).default(0),
  }),
} as const

export const refundSchemas = {
  create: z.object({
    transactionId: z.string().uuid(),
    amount: z.number().positive(),
    reason: z.string().max(500).optional(),
  }),
} as const

export const disputeSchemas = {
  open: z.object({
    transactionId: z.string().uuid(),
    reason: z.string().min(1).max(1000),
  }),
  submitEvidence: z.object({
    disputeId: z.string().uuid(),
    evidence: z.record(z.string(), z.unknown()),
  }),
  resolve: z.object({
    disputeId: z.string().uuid(),
    resolution: z.enum(['won', 'lost']),
  }),
} as const

export const walletSchemas = {
  getBalance: z.object({
    merchantId: z.string().uuid(),
    currency: z.enum(['USD', 'EUR', 'GBP', 'MXN', 'BRL', 'COP', 'ARS', 'CLP']).optional(),
  }),
} as const

export const webhookSchemas = {
  register: z.object({
    merchantId: z.string().uuid(),
    url: z.string().url(),
    events: z.array(z.string().min(1)).min(1),
  }),
  delete: z.object({
    endpointId: z.string().uuid(),
  }),
  list: z.object({
    merchantId: z.string().uuid(),
  }),
} as const
