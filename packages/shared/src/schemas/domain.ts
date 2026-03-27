import { z } from 'zod'

export const riskPresetSchema = z.enum([
  'safe-hold',
  'stable-earn',
  'guarded-rebalance',
])

export const ruleSetSchema = z
  .object({
    id: z.string().min(1),
    name: z.string().min(1),
    riskPreset: riskPresetSchema,
    dailyCapUsd: z.number().positive(),
    maxTxUsd: z.number().positive(),
    allowedContracts: z.array(z.string().min(1)),
    allowedTokens: z.array(z.string().min(1)),
    requireManualConfirmation: z.boolean(),
    delegationExpiryHours: z.number().positive(),
    isEnabled: z.boolean(),
  })
  .strict()

export const agentIntentSchema = z
  .object({
    id: z.string().min(1),
    message: z.string().min(1),
    walletAddress: z.string().min(1),
    createdAt: z.string().datetime(),
  })
  .strict()

export const actionTypeSchema = z.enum([
  'approve',
  'permit',
  'transfer',
  'swap',
  'deposit',
])

export const actionPlanSchema = z
  .object({
    id: z.string().min(1),
    type: actionTypeSchema,
    title: z.string().min(1),
    summary: z.string().min(1),
    amount: z.string().min(1).optional(),
    tokenIn: z.string().min(1).optional(),
    tokenOut: z.string().min(1).optional(),
    targetContract: z.string().min(1).optional(),
    spender: z.string().min(1).optional(),
    requiresSignature: z.boolean(),
  })
  .strict()

export const riskLevelSchema = z.enum(['low', 'medium', 'high'])

export const riskReportSchema = z
  .object({
    level: riskLevelSchema,
    reasons: z.array(z.string().min(1)),
    violations: z.array(z.string().min(1)),
    saferAlternative: z.string().min(1).optional(),
  })
  .strict()

export const guardianCheckResultSchema = z
  .object({
    actionPlanId: z.string().min(1),
    isAllowed: z.boolean(),
    decodedAction: z.string().min(1),
    risk: riskReportSchema,
  })
  .strict()

export const activityStatusSchema = z.enum([
  'proposed',
  'approved',
  'rejected',
  'blocked',
  'executed',
])

export const activityItemSchema = z
  .object({
    id: z.string().min(1),
    createdAt: z.string().datetime(),
    title: z.string().min(1),
    status: activityStatusSchema,
    details: z.string().min(1),
  })
  .strict()
