import { validateEnv } from './env.js'

const env = validateEnv()

export const APP_CONFIG = {
  name: 'Payment System',
  version: '0.1.0',
  port: env.PORT,
  host: env.HOST,
  env: env.NODE_ENV,
  apiPrefix: '/api/v1',
} as const

export type AppConfig = typeof APP_CONFIG
