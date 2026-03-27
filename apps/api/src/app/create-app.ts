import { Hono } from 'hono'
import { cors } from 'hono/cors'

import { guardianRoute } from '../routes/guardian'
import { plannerRoute } from '../routes/planner'

export function createApp() {
  const app = new Hono()

  app.use('*', cors())

  app.get('/health', (c) =>
    c.json({
      status: 'ok',
    }),
  )

  app.route('/planner', plannerRoute)
  app.route('/guardian', guardianRoute)

  return app
}
