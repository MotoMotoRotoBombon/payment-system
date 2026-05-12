import { PrismaPg } from '@prisma/adapter-pg'
import pg from 'pg'
import { PrismaClient } from '../../generated/prisma/client.js'

import { validateEnv } from '../config/env.js'

const env = validateEnv()

const pool = new pg.Pool({
  connectionString: env.DATABASE_URL,
})

const adapter = new PrismaPg(pool)
export const prisma = new PrismaClient({ adapter })

export type { PrismaClient }
