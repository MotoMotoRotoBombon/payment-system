import Fastify from 'fastify'

import { APP_CONFIG } from '../config/index.js'

export async function createServer(): Promise<Fastify.FastifyInstance> {
  const server = Fastify({
    logger: {
      level: APP_CONFIG.env === 'production' ? 'info' : 'debug',
      transport:
        APP_CONFIG.env !== 'production'
          ? { target: 'pino-pretty', options: { colorize: true } }
          : undefined,
    },
  })

  return server
}
