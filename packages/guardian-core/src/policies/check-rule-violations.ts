import type { ActionPlan, RuleSet } from '@shared/types'

function includesCaseInsensitive(values: string[], candidate?: string) {
  if (!candidate) {
    return false
  }

  return values.some((value) => value.toLowerCase() === candidate.toLowerCase())
}

export function getRuleViolations(actionPlan: ActionPlan, ruleSet: RuleSet) {
  const violations: string[] = []

  const numericAmount = Number(actionPlan.amount)
  const hasNumericAmount = Number.isFinite(numericAmount)

  if (hasNumericAmount && numericAmount > ruleSet.maxTxUsd) {
    violations.push('Requested amount exceeds the maximum transaction limit.')
  }

  if (
    actionPlan.targetContract &&
    !includesCaseInsensitive(ruleSet.allowedContracts, actionPlan.targetContract)
  ) {
    violations.push('Target contract is not present in the allowlist.')
  }

  if (actionPlan.spender && !includesCaseInsensitive(ruleSet.allowedContracts, actionPlan.spender)) {
    violations.push('Spender is not present in the allowlist.')
  }

  if (actionPlan.tokenIn && !includesCaseInsensitive(ruleSet.allowedTokens, actionPlan.tokenIn)) {
    violations.push('Input token is outside the allowed token set.')
  }

  if (actionPlan.tokenOut && !includesCaseInsensitive(ruleSet.allowedTokens, actionPlan.tokenOut)) {
    violations.push('Output token is outside the allowed token set.')
  }

  if (!ruleSet.isEnabled) {
    violations.push('Rule set is disabled.')
  }

  return violations
}
