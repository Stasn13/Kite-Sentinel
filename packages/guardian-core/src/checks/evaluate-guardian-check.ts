import type { ActionPlan, GuardianCheckResult, RuleSet } from '@shared/types'

import { getRuleViolations } from '../policies/check-rule-violations'
import { buildRiskReport } from '../scoring/score-risk'

function describeAction(actionPlan: ActionPlan) {
  const amount = actionPlan.amount ? `${actionPlan.amount} ` : ''
  const route =
    actionPlan.tokenIn && actionPlan.tokenOut
      ? `${actionPlan.tokenIn} to ${actionPlan.tokenOut}`
      : actionPlan.summary

  return `${actionPlan.type.toUpperCase()}: ${amount}${route}`.trim()
}

export function evaluateGuardianCheck(
  actionPlan: ActionPlan,
  ruleSet: RuleSet,
): GuardianCheckResult {
  const violations = getRuleViolations(actionPlan, ruleSet)
  const risk = buildRiskReport({ actionPlan, ruleSet, violations })

  return {
    actionPlanId: actionPlan.id,
    isAllowed: violations.length === 0 && risk.level !== 'high',
    decodedAction: describeAction(actionPlan),
    risk,
  }
}
