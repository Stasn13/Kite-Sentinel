import type {
  ActionPlan,
  ActivityItem,
  AgentIntent,
  GuardianCheckResult,
  RiskReport,
  RuleSet,
} from '../types'
import {
  actionPlanSchema,
  activityItemSchema,
  agentIntentSchema,
  guardianCheckResultSchema,
  riskReportSchema,
  ruleSetSchema,
} from '../schemas'

export const mockRuleSet: RuleSet = ruleSetSchema.parse({
  id: 'ruleset-primary',
  name: 'Primary Guardrail Policy',
  riskPreset: 'guarded-rebalance',
  dailyCapUsd: 2500,
  maxTxUsd: 1200,
  allowedContracts: [
    '0x1111111254eeb25477b68fb85ed929f73a960582',
    '0xdef1c0ded9bec7f1a1670819833240f027b25eff',
  ],
  allowedTokens: ['USDC', 'ETH', 'wstETH'],
  requireManualConfirmation: true,
  delegationExpiryHours: 12,
  isEnabled: true,
})

export const mockAgentIntent: AgentIntent = agentIntentSchema.parse({
  id: 'intent-001',
  message: 'Rebalance 500 USDC into ETH with a guarded route and no open-ended approvals.',
  walletAddress: '0x7A3A4dF2B9b7D0918e56dB8e6F88f21E7a4cB321',
  createdAt: '2026-03-27T12:00:00.000Z',
})

export const mockActionPlan: ActionPlan = actionPlanSchema.parse({
  id: 'plan-001',
  type: 'swap',
  title: 'Swap USDC into ETH',
  summary: 'Execute a capped USDC to ETH swap on an allowlisted router.',
  amount: '500',
  tokenIn: 'USDC',
  tokenOut: 'ETH',
  targetContract: '0x1111111254eeb25477b68fb85ed929f73a960582',
  spender: '0x1111111254eeb25477b68fb85ed929f73a960582',
  requiresSignature: true,
})

export const mockRiskReport: RiskReport = riskReportSchema.parse({
  level: 'medium',
  reasons: [
    'Requested action includes a signature step.',
    'Target contract is allowlisted but still requires user confirmation.',
  ],
  violations: [],
  saferAlternative: 'Reduce the swap size to 300 USDC for a lower per-transaction exposure.',
})

export const mockGuardianCheckResult: GuardianCheckResult = guardianCheckResultSchema.parse({
  actionPlanId: mockActionPlan.id,
  isAllowed: true,
  decodedAction:
    'Swap 500 USDC for ETH via the allowlisted 1inch router with manual confirmation required.',
  risk: mockRiskReport,
})

export const mockActivityItemProposed: ActivityItem = activityItemSchema.parse({
  id: 'activity-001',
  createdAt: '2026-03-27T12:02:00.000Z',
  title: 'Planner preview generated',
  status: 'proposed',
  details: 'Generated a guarded swap preview for 500 USDC to ETH.',
})

export const mockActivityItemApproved: ActivityItem = activityItemSchema.parse({
  id: 'activity-002',
  createdAt: '2026-03-27T12:05:00.000Z',
  title: 'Guardian review passed',
  status: 'approved',
  details: 'Action passed deterministic policy checks under the active rule set.',
})

export const mockActivityItems: ActivityItem[] = [
  mockActivityItemProposed,
  mockActivityItemApproved,
]
