async function bootstrap(): Promise<void> {
  const { validateEnv } = await import('./infrastructure/config/env.js')
  validateEnv()

  const { createServer } = await import('./infrastructure/http/server.js')

  const server = await createServer()

  await server.listen({ port: 3000, host: '0.0.0.0' })
  server.log.info({ port: 3000 }, 'Server started')
}

bootstrap().catch((err: unknown) => {
  process.stderr.write(`Failed to start server: ${String(err)}\n`)
  process.exit(1)
})
