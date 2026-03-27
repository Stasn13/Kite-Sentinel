# Kite Sentinel — LLM Project Context Pack v2

## 1) Project one-liner
Kite Sentinel is a controlled DeFi assistant for Kite that helps users plan portfolio actions, preview risk, and block unsafe approvals, permits, delegations, and execution paths.

## 2) Product goal
Build a demo where a user can:
1. connect a wallet
2. define a personal rule set
3. submit a natural-language intent
4. receive a structured action plan
5. preview decoded actions in human-readable form
6. see deterministic risk checks and policy violations
7. approve or reject the proposal
8. see the outcome in an activity timeline / audit trail

## 3) Product principles
### LLM responsibilities
LLM may help with:
- intent parsing
- explanation generation
- summarization
- UX copy

### Deterministic system responsibilities
LLM must NOT be the source of truth for safety.
Safety and permission decisions must come from deterministic validation and policy checks.

### Delivery principle
Build mock-first, but structure the repo from day one so backend modules can be added without reshuffling the whole codebase.

## 4) MVP scope
Prioritize:
- Rules Dashboard
- Intent / Planner input
- Guardian preview
- Manual confirmation
- Activity log
- shared contracts between web and api

Do NOT prioritize for the first slice:
- real AI orchestration
- persistent database
- real onchain execution
- auth complexity
- relayer / signer infrastructure
- advanced strategy logic
- multi-user organizations

## 5) Recommended stack
### Frontend
- Vite
- React
- TypeScript
- Tailwind CSS
- shadcn/ui or lightweight component layer
- Zustand or simple local state
- TanStack Query only when API calls actually appear
- Vitest

### Shared contracts
- TypeScript
- Zod

### Backend
- Node.js
- Fastify or Hono
- TypeScript
- Zod
- simple in-memory or file-based storage for demo stage

### Web3 later
- viem
- wagmi

## 6) Repo strategy
Use a structured repo immediately.

Recommended layout:

```txt
kite-sentinel/
  apps/
    web/
      src/
        app/
        pages/
          rules-dashboard/
          planner/
          guardian-flow/
          activity/
        widgets/
        features/
        entities/
        shared/
          ui/
          lib/
          hooks/
    api/
      src/
        app/
        routes/
        modules/
          rules/
          planner/
          guardian/
          activity/
        services/
        lib/
        mocks/
        server.ts
  packages/
    shared/
      src/
        types/
        schemas/
        constants/
        mappers/
        mocks/
    guardian-core/
      src/
        checks/
        scoring/
        policies/
        index.ts
    planner-core/
      src/
        normalize/
        mock-planner/
        prompts/
        index.ts
  docs/
```

## 7) Why this structure
### `apps/web`
Contains the user-facing product:
- Rules Dashboard
- planner input
- guardian preview
- activity timeline
- wallet UI later

### `apps/api`
Contains server responsibilities:
- route handlers
- planner endpoint
- guardian evaluation endpoint
- rule persistence
- audit trail
- future AI provider integration
- future wallet session / secure integrations

### `packages/shared`
Contains contracts used by both frontend and backend:
- domain types
- zod schemas
- enums
- DTOs
- constants
- mock payload shapes

### `packages/guardian-core`
Contains pure deterministic safety logic:
- validation checks
- risk scoring
- rule matching
- allowlist checks
- approval / permit policy checks

### `packages/planner-core`
Contains planner utilities:
- intent normalization
- mock planner output
- future LLM adapter boundary

## 8) Architectural rule
Keep domain contracts and deterministic policy logic portable.
Business logic should be reusable from:
- web mocks
- API routes
- future tests

Prefer pure functions for:
- guardian checks
- risk scoring
- policy evaluation
- plan normalization

## 9) Domain model to implement first

### RuleSet
```ts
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
```

### AgentIntent
```ts
export interface AgentIntent {
  id: string
  message: string
  walletAddress: string
  createdAt: string
}
```

### ActionPlan
```ts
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
```

### RiskReport
```ts
export type RiskLevel = 'low' | 'medium' | 'high'

export interface RiskReport {
  level: RiskLevel
  reasons: string[]
  violations: string[]
  saferAlternative?: string
}
```

### GuardianCheckResult
```ts
export interface GuardianCheckResult {
  actionPlanId: string
  isAllowed: boolean
  decodedAction: string
  risk: RiskReport
}
```

### ActivityItem
```ts
export type ActivityStatus = 'proposed' | 'approved' | 'rejected' | 'blocked' | 'executed'

export interface ActivityItem {
  id: string
  createdAt: string
  title: string
  status: ActivityStatus
  details: string
}
```

## 10) Zod schemas to create first
Create matching schemas for:
- ruleSetSchema
- agentIntentSchema
- actionPlanSchema
- riskReportSchema
- guardianCheckResultSchema
- activityItemSchema

Rules:
- keep enums explicit
- validate positive numeric fields
- use strict object schemas
- keep schema shape close to domain types
- use shared schemas from `packages/shared`

## 11) API contracts to define early
Even if the backend is mocked, define request/response shapes now.

### Planner route
`POST /planner/preview`

Request:
```ts
interface PlannerPreviewRequest {
  intent: AgentIntent
  ruleSet: RuleSet
}
```

Response:
```ts
interface PlannerPreviewResponse {
  actionPlan: ActionPlan
}
```

### Guardian route
`POST /guardian/check`

Request:
```ts
interface GuardianCheckRequest {
  actionPlan: ActionPlan
  ruleSet: RuleSet
}
```

Response:
```ts
interface GuardianCheckResponse {
  result: GuardianCheckResult
}
```

### Activity route
`GET /activity`
`POST /activity`

Request:
```ts
interface CreateActivityRequest {
  item: ActivityItem
}
```

## 12) Backend module boundaries

### `modules/rules`
Responsibilities:
- get current rule set
- validate and save rule set
- later persist user settings

### `modules/planner`
Responsibilities:
- accept natural-language intent
- normalize request
- return mock or future LLM-backed action plan

### `modules/guardian`
Responsibilities:
- evaluate action plan against rule set
- run deterministic checks
- return structured risk result

### `modules/activity`
Responsibilities:
- append activity records
- list timeline items
- later support audit history

## 13) Screens to build first

### A. Rules Dashboard
Show:
- preset selector
- daily cap
- max transaction
- allowlist editor
- confirmation toggle
- expiry selector
- validation status

### B. Planner / Intent screen
Show:
- text input
- example prompts
- generated ActionPlan card from mock data or mocked API

### C. Guardian preview
Show:
- action summary
- decoded details
- risk badge
- rule violations
- safer alternative
- approve / reject buttons

### D. Activity timeline
Show:
- list of proposed / approved / blocked actions
- timestamps
- short explanation

## 14) Minimal risk model for MVP

### Low
- whitelisted contract
- capped amount
- short expiry
- manual confirmation required

### Medium
- large amount but still under limits
- known protocol with broad approval
- reusable permission with limited cap

### High
- unlimited approval
- unknown spender
- action outside user rules
- long-lived delegation
- contract not in allowlist

## 15) Mock flow for first demo
1. user opens Rules Dashboard
2. edits rule preset and limits
3. user enters intent like "move 10% to a safer strategy"
4. planner returns mocked `ActionPlan`
5. guardian evaluates mocked approval / permit / swap
6. guardian returns low / medium / high risk result
7. user approves or rejects
8. item appears in activity timeline
9. web may use local state first, then switch to API with the same shared contracts

## 16) Exact implementation order
1. scaffold repo with `apps/web`, `apps/api`, `packages/shared`, `packages/guardian-core`, `packages/planner-core`
2. configure TypeScript path aliases / workspace references
3. define shared domain types
4. add shared zod schemas
5. add mock fixtures in shared and api
6. implement pure guardian checks in `packages/guardian-core`
7. build Rules Dashboard in web
8. add planner preview mock endpoint in api
9. add guardian check mock endpoint in api
10. connect web to mocked endpoints or local mocks
11. build activity timeline
12. only then think about wallet integration

## 17) First vertical slice
Build this before anything else:
- one RuleSet editor in web
- one mocked planner preview route in api
- one mocked GuardianCheckResult from guardian-core
- one approve / reject action
- one activity timeline update

If this works, the system already feels like a real product.

## 18) Constraints for the coding assistant
When generating code for this project:
- prefer small files and explicit names
- avoid premature abstractions
- keep domain types and zod schemas in `packages/shared`
- keep deterministic safety logic in `packages/guardian-core`
- keep API handlers thin
- use mock data first
- do not introduce a database in the first slice
- keep business logic deterministic and testable
- do not hide core logic inside React components
- do not couple web types to local component props when shared contracts already exist

## 19) Good prompts for the project LLM
- "Create the workspace structure for apps/web, apps/api, packages/shared, packages/guardian-core, and packages/planner-core."
- "Create shared TypeScript domain types and zod schemas for RuleSet, AgentIntent, ActionPlan, RiskReport, GuardianCheckResult, and ActivityItem."
- "Build pure guardian check utilities that score risk for approve and permit actions."
- "Create a mocked POST /planner/preview route returning an ActionPlan."
- "Create a mocked POST /guardian/check route returning a GuardianCheckResult."
- "Build a Rules Dashboard page using the shared RuleSet contract."
- "Build a Guardian preview panel using the shared GuardianCheckResult contract."

## 20) First task to start with right now
Start with:
1. workspace scaffold
2. shared types
3. shared zod schemas
4. guardian-core pure checks
5. mock fixtures
6. Rules Dashboard UI

Only after that wire the planner and guardian mock API flow.
