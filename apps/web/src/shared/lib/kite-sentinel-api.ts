import {
  guardianCheckResponseSchema,
  plannerPreviewResponseSchema,
  type GuardianCheckRequest,
  type GuardianCheckResponse,
  type PlannerPreviewRequest,
  type PlannerPreviewResponse,
} from '@kite-sentinel/shared'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8787'

async function postJson<TRequest, TResponse>(
  path: string,
  payload: TRequest,
  parser: {
    parse: (value: unknown) => TResponse
  },
) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  })

  if (!response.ok) {
    throw new Error(`Request to ${path} failed with status ${response.status}.`)
  }

  return parser.parse(await response.json())
}

export function requestPlannerPreview(payload: PlannerPreviewRequest) {
  return postJson<PlannerPreviewRequest, PlannerPreviewResponse>(
    '/planner/preview',
    payload,
    plannerPreviewResponseSchema,
  )
}

export function requestGuardianCheck(payload: GuardianCheckRequest) {
  return postJson<GuardianCheckRequest, GuardianCheckResponse>(
    '/guardian/check',
    payload,
    guardianCheckResponseSchema,
  )
}
