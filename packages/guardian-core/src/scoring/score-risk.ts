import type { ActionPlan, RiskLevel, RiskReport, RuleSet } from '@shared/types'

interface RiskInput {
  actionPlan: ActionPlan
  ruleSet: RuleSet
  violations: string[]
}

function getAmount(actionPlan: ActionPlan) {
  const amount = Number(actionPlan.amount)
  return Number.isFinite(amount) ? amount : null
}

export function buildRiskReport({
  actionPlan,
  ruleSet,
  violations,
}: RiskInput): RiskReport {
  const reasons: string[] = []
  let level: RiskLevel = 'low'

  const amount = getAmount(actionPlan)
  const hasViolations = violations.length > 0
  const isAllowlistedTarget =
    actionPlan.targetContract !== undefined &&
    ruleSet.allowedContracts.includes(actionPlan.targetContract)
  const hasShortExpiry = ruleSet.delegationExpiryHours <= 24
  const needsManualConfirmation = ruleSet.requireManualConfirmation

  if (isAllowlistedTarget) {
    reasons.push('Target contract is allowlisted.')
  }

  if (amount !== null && amount <= ruleSet.maxTxUsd) {
    reasons.push('Requested amount stays within the per-transaction cap.')
  }

  if (hasShortExpiry) {
    reasons.push('Delegation expiry is short-lived.')
  }

  if (needsManualConfirmation) {
    reasons.push('Manual confirmation is required before execution.')
  }

  if (
    amount !== null &&
    amount > ruleSet.maxTxUsd * 0.7 &&
    amount <= ruleSet.maxTxUsd &&
    level === 'low'
  ) {
    level = 'medium'
    reasons.push('Requested amount is large relative to the current max transaction limit.')
  }

  if (actionPlan.type === 'approve' || actionPlan.type === 'permit') {
    level = level === 'low' ? 'medium' : level
    reasons.push('Reusable permissions require additional scrutiny.')
  }

  if (ruleSet.delegationExpiryHours > 24) {
    level = 'high'
    reasons.push('Delegation expiry is longer than the guarded policy window.')
  }

  if (hasViolations) {
    level = 'high'
    reasons.push('One or more rule violations were detected.')
  }

  return {
    level,
    reasons,
    violations,
    saferAlternative:
      level === 'high'
        ? 'Use an allowlisted contract, reduce the amount, or shorten delegation expiry.'
        : level === 'medium'
          ? 'Lower the amount or switch to a narrower permission scope before approval.'
          : 'Proceed with the current guarded route and keep confirmation enabled.',
  }
}
