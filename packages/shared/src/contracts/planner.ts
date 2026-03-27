import { z } from 'zod'

import type { ActionPlan, AgentIntent, RuleSet } from '../types'
import { actionPlanSchema, agentIntentSchema, ruleSetSchema } from '../schemas'

export interface PlannerPreviewRequest {
  intent: AgentIntent
  ruleSet: RuleSet
}

export interface PlannerPreviewResponse {
  actionPlan: ActionPlan
}

export const plannerPreviewRequestSchema = z
  .object({
    intent: agentIntentSchema,
    ruleSet: ruleSetSchema,
  })
  .strict()

export const plannerPreviewResponseSchema = z
  .object({
    actionPlan: actionPlanSchema,
  })
  .strict()
