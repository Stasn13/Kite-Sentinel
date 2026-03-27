import { serve } from '@hono/node-server'

import { createApp } from './app/create-app'

const app = createApp()
const port = Number(process.env.PORT ?? 8787)

serve({
  fetch: app.fetch,
  port,
})

console.log(`Kite Sentinel API listening on http://localhost:${port}`)
