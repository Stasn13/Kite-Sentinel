# Prompt For Another GPT Chat

Use this as the starting prompt in the other chat:

```md
I am working on a project called Kite Sentinel.

Please use the repo context below as the source of truth and continue implementation in the same direction.

Project source of truth:
- `kite-sentinel-llm-context-pack.md`

Current repository state:
- Monorepo scaffold exists with:
  - `apps/web`
  - `apps/api`
  - `packages/shared`
  - `packages/guardian-core`
  - `packages/planner-core`
- Shared domain types and Zod schemas are already implemented in `packages/shared/src`
- Mock fixtures are already implemented in `packages/shared/src/mocks/domain.ts`
- Deterministic guardian checks are already implemented in `packages/guardian-core/src`
- The frontend currently renders a Rules Dashboard in `apps/web/src/pages/rules-dashboard/ui.tsx`
- The dashboard already consumes shared mocks and computes guardian results through `@guardian-core`
- `apps/api` is only scaffolded and does not yet expose routes

Completed commits:
- `db58312` Add deterministic guardian checks
- `6e0619c` Scaffold workspace and shared packages
- `4660842` Refine shared mock fixtures
- `b07c2c3` Initial scaffold for Kite Sentinel

Constraints:
- Use `pnpm`
- Keep shared contracts in `packages/shared`
- Keep deterministic safety logic in `packages/guardian-core`
- Keep API handlers thin
- Do not add database code yet
- Do not add wallet integration yet
- Keep implementing the context pack in order, with small commits

Suggested next task:
1. Define shared API contracts for:
   - `POST /planner/preview`
   - `POST /guardian/check`
   - `GET /activity`
   - `POST /activity`
2. Create mocked API routes in `apps/api`
3. Connect `apps/web` to those mocked endpoints
4. Then continue with editable Rules Dashboard and approve/reject flow

When answering, first summarize what is already implemented, then propose the exact next slice, and keep changes aligned with the existing architecture.
```
