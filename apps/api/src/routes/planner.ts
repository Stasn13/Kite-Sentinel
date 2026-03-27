import { Hono } from 'hono'

import {
  mockActionPlan,
  plannerPreviewRequestSchema,
  plannerPreviewResponseSchema,
} from '@kite-sentinel/shared'

import { parseWithSchema } from '../lib/parse-with-schema'

export const plannerRoute = new Hono()

plannerRoute.post('/preview', async (c) => {
  const payload = await c.req.json()
  const parsed = parseWithSchema(plannerPreviewRequestSchema, payload)

  if (!parsed.ok) {
    return c.json(
      {
        message: 'Invalid planner preview request.',
        errors: parsed.error,
      },
      400,
    )
  }

  const response = plannerPreviewResponseSchema.parse({
    actionPlan: mockActionPlan,
  })

  return c.json(response, 200)
})
