import { z } from 'zod'

import type { ActionPlan, GuardianCheckResult, RuleSet } from '../types'
import { actionPlanSchema, guardianCheckResultSchema, ruleSetSchema } from '../schemas'

export interface GuardianCheckRequest {
  actionPlan: ActionPlan
  ruleSet: RuleSet
}

export interface GuardianCheckResponse {
  result: GuardianCheckResult
}

export const guardianCheckRequestSchema = z
  .object({
    actionPlan: actionPlanSchema,
    ruleSet: ruleSetSchema,
  })
  .strict()

export const guardianCheckResponseSchema = z
  .object({
    result: guardianCheckResultSchema,
  })
  .strict()
