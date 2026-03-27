import { evaluateGuardianCheck } from '@guardian-core'
import {
  formatUsd,
  getRuleSetStatus,
} from '../../entities/rule'
import {
  mockActionPlan,
  mockActivityItems,
  mockAgentIntent,
  mockRuleSet,
} from '@shared/mocks'
import {
  activityItemSchema,
  actionPlanSchema,
  agentIntentSchema,
  guardianCheckResultSchema,
  ruleSetSchema,
} from '@shared/schemas'

const parsedRuleSet = ruleSetSchema.parse(mockRuleSet)
const parsedIntent = agentIntentSchema.parse(mockAgentIntent)
const parsedActionPlan = actionPlanSchema.parse(mockActionPlan)
const parsedGuardianCheck = guardianCheckResultSchema.parse(
  evaluateGuardianCheck(parsedActionPlan, parsedRuleSet),
)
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
              <strong>{parsedActionPlan.title}</strong>
            </div>
            <div className="metric-row">
              <span className="metric-label">Type</span>
              <strong>{parsedActionPlan.type}</strong>
            </div>
            <div className="metric-row">
              <span className="metric-label">Route</span>
              <strong>
                {parsedActionPlan.tokenIn} → {parsedActionPlan.tokenOut}
              </strong>
            </div>
            <div className="metric-row">
              <span className="metric-label">Signature</span>
              <span className="status-chip status-chip--signature">
                {parsedActionPlan.requiresSignature ? 'Required' : 'Not needed'}
              </span>
            </div>
          </article>

          <article className="panel">
            <h2>Guardian Result</h2>
            <div className="metric-row">
              <span className="metric-label">Decision</span>
              <span className="status-chip status-chip--allowed">
                {parsedGuardianCheck.isAllowed ? 'Allowed' : 'Blocked'}
              </span>
            </div>
            <div className="metric-row">
              <span className="metric-label">Risk</span>
              <span className={getRiskChipClass(parsedGuardianCheck.risk.level)}>
                {parsedGuardianCheck.risk.level}
              </span>
            </div>
            <p>{parsedGuardianCheck.decodedAction}</p>
            <h3>Reasons</h3>
            <ul>
              {parsedGuardianCheck.risk.reasons.map((reason) => (
                <li key={reason}>{reason}</li>
              ))}
            </ul>
            <h3>Safer alternative</h3>
            <p>{parsedGuardianCheck.risk.saferAlternative}</p>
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
