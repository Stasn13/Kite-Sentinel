# Kite Sentinel Handoff

## Project summary
Kite Sentinel is a controlled DeFi assistant for Kite. The product goal is to let a user define a rule set, submit an intent, receive a structured action plan, preview deterministic risk checks, approve or reject the proposal, and see the result in an activity timeline.

This repo is being implemented from `kite-sentinel-llm-context-pack.md` in order, with small commits.

## Current repo state
- Monorepo/workspace scaffold is in place with `pnpm`.
- Frontend lives in `apps/web`.
- Shared contracts live in `packages/shared`.
- Deterministic safety logic lives in `packages/guardian-core`.
- Shared API contracts now exist in `packages/shared/src/contracts`.
- Mock API routes now exist in `apps/api`.
- `packages/planner-core` still exists as a scaffold only.
- No database or real persistence yet.

## Implemented so far

### 1. Workspace structure
- `apps/web`
- `apps/api`
- `packages/shared`
- `packages/guardian-core`
- `packages/planner-core`

### 2. Shared domain contracts
Implemented in:
- [packages/shared/src/types/domain.ts](/Users/stanislav.gavrylenko/Desktop/kite-sentinel/packages/shared/src/types/domain.ts)

Includes:
- `RuleSet`
- `AgentIntent`
- `ActionPlan`
- `RiskReport`
- `GuardianCheckResult`
- `ActivityItem`

### 3. Shared Zod schemas
Implemented in:
- [packages/shared/src/schemas/domain.ts](/Users/stanislav.gavrylenko/Desktop/kite-sentinel/packages/shared/src/schemas/domain.ts)

Notes:
- explicit enums
- strict object schemas
- positive validation on numeric limits

### 4. Mock fixtures
Implemented in:
- [packages/shared/src/mocks/domain.ts](/Users/stanislav.gavrylenko/Desktop/kite-sentinel/packages/shared/src/mocks/domain.ts)

Includes:
- 1 `RuleSet`
- 1 `AgentIntent`
- 1 `ActionPlan`
- 1 `RiskReport`
- 1 `GuardianCheckResult`-compatible fixture path via evaluation
- 2 `ActivityItem` records

### 5. Shared API contracts
Implemented in:
- [packages/shared/src/contracts/planner.ts](/Users/stanislav.gavrylenko/Desktop/kite-sentinel/packages/shared/src/contracts/planner.ts)
- [packages/shared/src/contracts/guardian.ts](/Users/stanislav.gavrylenko/Desktop/kite-sentinel/packages/shared/src/contracts/guardian.ts)
- [packages/shared/src/contracts/activity.ts](/Users/stanislav.gavrylenko/Desktop/kite-sentinel/packages/shared/src/contracts/activity.ts)

Includes:
- planner preview request/response types and zod schemas
- guardian check request/response types and zod schemas
- activity request/response contracts and zod schemas

### 6. Deterministic guardian-core
Implemented in:
- [packages/guardian-core/src/checks/evaluate-guardian-check.ts](/Users/stanislav.gavrylenko/Desktop/kite-sentinel/packages/guardian-core/src/checks/evaluate-guardian-check.ts)
- [packages/guardian-core/src/policies/check-rule-violations.ts](/Users/stanislav.gavrylenko/Desktop/kite-sentinel/packages/guardian-core/src/policies/check-rule-violations.ts)
- [packages/guardian-core/src/scoring/score-risk.ts](/Users/stanislav.gavrylenko/Desktop/kite-sentinel/packages/guardian-core/src/scoring/score-risk.ts)

Current logic:
- checks max transaction amount
- checks allowlisted contracts/spenders
- checks allowed tokens
- checks disabled rulesets
- computes `low` / `medium` / `high` risk
- produces `GuardianCheckResult`

### 7. Mock API layer
Implemented in:
- [apps/api/src/app/create-app.ts](/Users/stanislav.gavrylenko/Desktop/kite-sentinel/apps/api/src/app/create-app.ts)
- [apps/api/src/routes/planner.ts](/Users/stanislav.gavrylenko/Desktop/kite-sentinel/apps/api/src/routes/planner.ts)
- [apps/api/src/routes/guardian.ts](/Users/stanislav.gavrylenko/Desktop/kite-sentinel/apps/api/src/routes/guardian.ts)
- [apps/api/src/server.ts](/Users/stanislav.gavrylenko/Desktop/kite-sentinel/apps/api/src/server.ts)

Current API behavior:
- registers `POST /planner/preview`
- validates planner input with shared zod
- returns mocked `ActionPlan`
- registers `POST /guardian/check`
- validates guardian input with shared zod
- evaluates guardian output through `@guardian-core`
- exposes `GET /health`

### 8. Current frontend slice
Implemented in:
- [apps/web/src/pages/rules-dashboard/ui.tsx](/Users/stanislav.gavrylenko/Desktop/kite-sentinel/apps/web/src/pages/rules-dashboard/ui.tsx)
- [apps/web/src/shared/lib/kite-sentinel-api.ts](/Users/stanislav.gavrylenko/Desktop/kite-sentinel/apps/web/src/shared/lib/kite-sentinel-api.ts)

What the current UI shows:
- Rules Dashboard summary
- Planner preview loaded through the mocked planner API
- Guardian result loaded through the mocked guardian API
- Allowlists
- Activity timeline

Important detail:
- the Rules Dashboard is still display-oriented
- it is not yet a real editor
- the web app no longer depends on a local guardian result path inside the UI
- the web app expects the API at `http://localhost:8787` by default

## Tooling and commands
- Package manager: `pnpm`
- Root dev command: `pnpm dev`
- Root build command: `pnpm build`
- Root lint command: `pnpm lint`
- API dev command: `pnpm --filter @kite-sentinel/api dev`

Verified working:
- `pnpm build`
- `pnpm lint`
- `pnpm --filter @kite-sentinel/api build`

## Recent commits
- `f084306` `Connect dashboard to mocked API routes`
- `9df6c59` `Add mocked planner and guardian routes`
- `de8e1be` `Add shared API contracts`
- `db58312` `Add deterministic guardian checks`
- `6e0619c` `Scaffold workspace and shared packages`
- `4660842` `Refine shared mock fixtures`
- `b07c2c3` `Initial scaffold for Kite Sentinel`

## What is not done yet
- planner-core implementation
- activity API routes
- Rules Dashboard form editing
- Planner input screen
- Guardian preview screen with approve/reject flow
- Activity timeline state updates
- optimistic/local workflow for approve-reject state changes
- wallet integration
- tests

## Recommended next implementation order
Continue following the context pack:
1. add activity routes in `apps/api`
2. make the Rules Dashboard editable instead of display-only
3. add explicit approve / reject actions in the web flow
4. wire activity timeline updates from user actions
5. split Rules Dashboard / Planner / Guardian Preview into clearer page or widget boundaries
6. only then expand `planner-core` and richer mock-planner behavior

## Constraints to keep
- keep business logic deterministic
- keep shared contracts in `packages/shared`
- keep safety logic in `packages/guardian-core`
- keep API handlers thin
- no database yet
- no real wallet / onchain execution yet
- avoid hiding core safety logic inside React components

## Notes for another GPT/chat
- The old flat `src/shared/...` structure was moved into `packages/shared/...`.
- The active frontend app is `apps/web`.
- The API app is now real enough to run locally, but still mocked and thin.
- The repo should continue with small, sequential commits.
- The context source of truth is [kite-sentinel-llm-context-pack.md](/Users/stanislav.gavrylenko/Desktop/kite-sentinel/kite-sentinel-llm-context-pack.md).
