import { startTransition, useEffect, useState } from 'react'

import {
  formatUsd,
  getRuleSetStatus,
} from '../../entities/rule'
import {
  mockActivityItems,
  mockAgentIntent,
  mockRuleSet,
} from '@shared/mocks'
import {
  activityItemSchema,
  agentIntentSchema,
  ruleSetSchema,
} from '@shared/schemas'
import type { ActionPlan, GuardianCheckResult } from '@shared/types'

import {
  requestGuardianCheck,
  requestPlannerPreview,
} from '../../shared/lib/kite-sentinel-api'

const parsedRuleSet = ruleSetSchema.parse(mockRuleSet)
const parsedIntent = agentIntentSchema.parse(mockAgentIntent)
const parsedActivityItems = mockActivityItems.map((item) =>
  activityItemSchema.parse(item),
)

function getRiskChipClass(level: 'low' | 'medium' | 'high') {
  return `status-chip status-chip--${level}`
}

function getActivityChipClass(status: string) {
  return `status-chip status-chip--${status}`
}

export function RulesDashboardPage() {
  const [actionPlan, setActionPlan] = useState<ActionPlan | null>(null)
  const [guardianCheck, setGuardianCheck] = useState<GuardianCheckResult | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  useEffect(() => {
    let isCancelled = false

    async function loadPreview() {
      setIsLoading(true)
      setErrorMessage(null)

      try {
        const plannerResponse = await requestPlannerPreview({
          intent: parsedIntent,
          ruleSet: parsedRuleSet,
        })

        const guardianResponse = await requestGuardianCheck({
          actionPlan: plannerResponse.actionPlan,
          ruleSet: parsedRuleSet,
        })

        if (isCancelled) {
          return
        }

        startTransition(() => {
          setActionPlan(plannerResponse.actionPlan)
          setGuardianCheck(guardianResponse.result)
        })
      } catch (error) {
        if (isCancelled) {
          return
        }

        setErrorMessage(
          error instanceof Error
            ? error.message
            : 'Unable to load planner and guardian preview.',
        )
      } finally {
        if (!isCancelled) {
          setIsLoading(false)
        }
      }
    }

    void loadPreview()

    return () => {
      isCancelled = true
    }
  }, [])

  return (
    <main className="app-shell">
      <section className="dashboard">
        <header className="dashboard__hero">
          <p className="dashboard__eyebrow">Kite Sentinel / Mock-first Contracts</p>
          <h1>Rules Dashboard</h1>
          <p>
            First frontend slice wired to portable domain contracts from the context pack:
            rule sets, planner intent, action plan preview, guardian result, and activity
            timeline. No backend code is introduced yet.
          </p>
        </header>

        <div className="dashboard__grid">
          <article className="panel">
            <h2>{parsedRuleSet.name}</h2>
            <div className="metric-row">
              <span className="metric-label">Preset</span>
              <strong>{parsedRuleSet.riskPreset}</strong>
            </div>
            <div className="metric-row">
              <span className="metric-label">Status</span>
              <span className="status-chip status-chip--enabled">
                {getRuleSetStatus(parsedRuleSet)}
              </span>
            </div>
            <div className="metric-row">
              <span className="metric-label">Daily cap</span>
              <strong>{formatUsd(parsedRuleSet.dailyCapUsd)}</strong>
            </div>
            <div className="metric-row">
              <span className="metric-label">Max transaction</span>
              <strong>{formatUsd(parsedRuleSet.maxTxUsd)}</strong>
            </div>
            <div className="metric-row">
              <span className="metric-label">Manual confirmation</span>
              <strong>{parsedRuleSet.requireManualConfirmation ? 'Required' : 'Optional'}</strong>
            </div>
            <div className="metric-row">
              <span className="metric-label">Delegation expiry</span>
              <strong>{parsedRuleSet.delegationExpiryHours}h</strong>
            </div>
          </article>

          <article className="panel">
            <h2>Planner Preview</h2>
            <div className="metric-row">
              <span className="metric-label">Intent</span>
              <strong>{parsedIntent.id}</strong>
            </div>
            <p>{parsedIntent.message}</p>
            <div className="metric-row">
              <span className="metric-label">Wallet</span>
              <strong>{parsedIntent.walletAddress}</strong>
            </div>
            <div className="metric-row">
              <span className="metric-label">Plan</span>
              <strong>{actionPlan?.title ?? 'Loading preview...'}</strong>
            </div>
            <div className="metric-row">
              <span className="metric-label">Type</span>
              <strong>{actionPlan?.type ?? 'Pending'}</strong>
            </div>
            <div className="metric-row">
              <span className="metric-label">Route</span>
              <strong>
                {actionPlan?.tokenIn ?? '...'} → {actionPlan?.tokenOut ?? '...'}
              </strong>
            </div>
            <div className="metric-row">
              <span className="metric-label">Signature</span>
              <span className="status-chip status-chip--signature">
                {actionPlan ? (actionPlan.requiresSignature ? 'Required' : 'Not needed') : 'Pending'}
              </span>
            </div>
          </article>

          <article className="panel">
            <h2>Guardian Result</h2>
            {errorMessage ? <p className="panel__error">{errorMessage}</p> : null}
            <div className="metric-row">
              <span className="metric-label">Decision</span>
              <span
                className={`status-chip ${
                  guardianCheck?.isAllowed
                    ? 'status-chip--allowed'
                    : guardianCheck
                      ? 'status-chip--blocked'
                      : 'status-chip--signature'
                }`}
              >
                {guardianCheck ? (guardianCheck.isAllowed ? 'Allowed' : 'Blocked') : 'Pending'}
              </span>
            </div>
            <div className="metric-row">
              <span className="metric-label">Risk</span>
              <span
                className={
                  guardianCheck
                    ? getRiskChipClass(guardianCheck.risk.level)
                    : 'status-chip status-chip--signature'
                }
              >
                {guardianCheck?.risk.level ?? 'loading'}
              </span>
            </div>
            <p>
              {guardianCheck?.decodedAction ??
                'Requesting planner preview and running guardian checks through the API.'}
            </p>
            <h3>Reasons</h3>
            <ul>
              {(guardianCheck?.risk.reasons ?? ['Awaiting guardian response from the API.']).map(
                (reason) => (
                  <li key={reason}>{reason}</li>
                ),
              )}
            </ul>
            <h3>Safer alternative</h3>
            <p>{guardianCheck?.risk.saferAlternative ?? 'Pending guardian analysis.'}</p>
            <div className="panel__actions">
              <button
                className="ghost-button"
                type="button"
                onClick={() => window.location.reload()}
                disabled={isLoading}
              >
                Refresh Preview
              </button>
            </div>
          </article>
        </div>

        <article className="panel">
          <h2>Allowlists</h2>
          {parsedRuleSet.allowedContracts.map((contract) => (
            <div className="list-row" key={contract}>
              <span className="list-label">Contract</span>
              <strong>{contract}</strong>
            </div>
          ))}
          {parsedRuleSet.allowedTokens.map((token) => (
            <div className="list-row" key={token}>
              <span className="list-label">Token</span>
              <strong>{token}</strong>
            </div>
          ))}
        </article>

        <article className="panel">
          <h2>Activity Timeline</h2>
          {parsedActivityItems.map((item) => (
            <div className="list-row" key={item.id}>
              <div>
                <strong>{item.title}</strong>
                <p>{item.details}</p>
              </div>
              <span className={getActivityChipClass(item.status)}>{item.status}</span>
            </div>
          ))}
        </article>

        <p className="dashboard__footer">
          Shared contracts are now ready for future frontend modules and a later API layer.
        </p>
      </section>
    </main>
  )
}
