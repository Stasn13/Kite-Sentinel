export type RiskPreset = 'safe-hold' | 'stable-earn' | 'guarded-rebalance'

export interface RuleSet {
  id: string
  name: string
  riskPreset: RiskPreset
  dailyCapUsd: number
  maxTxUsd: number
  allowedContracts: string[]
  allowedTokens: string[]
  requireManualConfirmation: boolean
  delegationExpiryHours: number
  isEnabled: boolean
}

export interface AgentIntent {
  id: string
  message: string
  walletAddress: string
  createdAt: string
}

export type ActionType = 'approve' | 'permit' | 'transfer' | 'swap' | 'deposit'

export interface ActionPlan {
  id: string
  type: ActionType
  title: string
  summary: string
  amount?: string
  tokenIn?: string
  tokenOut?: string
  targetContract?: string
  spender?: string
  requiresSignature: boolean
}

export type RiskLevel = 'low' | 'medium' | 'high'

export interface RiskReport {
  level: RiskLevel
  reasons: string[]
  violations: string[]
  saferAlternative?: string
}

export interface GuardianCheckResult {
  actionPlanId: string
  isAllowed: boolean
  decodedAction: string
  risk: RiskReport
}

export type ActivityStatus =
  | 'proposed'
  | 'approved'
  | 'rejected'
  | 'blocked'
  | 'executed'

export interface ActivityItem {
  id: string
  createdAt: string
  title: string
  status: ActivityStatus
  details: string
}
