import { Hono } from 'hono'

import { evaluateGuardianCheck } from '@guardian-core'
import {
  guardianCheckRequestSchema,
  guardianCheckResponseSchema,
} from '@kite-sentinel/shared'

import { parseWithSchema } from '../lib/parse-with-schema'

export const guardianRoute = new Hono()

guardianRoute.post('/check', async (c) => {
  const payload = await c.req.json()
  const parsed = parseWithSchema(guardianCheckRequestSchema, payload)

  if (!parsed.ok) {
    return c.json(
      {
        message: 'Invalid guardian check request.',
        errors: parsed.error,
      },
      400,
    )
  }

  const result = evaluateGuardianCheck(parsed.data.actionPlan, parsed.data.ruleSet)
  const response = guardianCheckResponseSchema.parse({ result })

  return c.json(response, 200)
})
