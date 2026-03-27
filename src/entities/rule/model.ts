import type { RuleSet } from '../../shared/types'

export function formatUsd(amount: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount)
}

export function getRuleSetStatus(ruleSet: RuleSet) {
  return ruleSet.isEnabled ? 'Enabled' : 'Disabled'
}
