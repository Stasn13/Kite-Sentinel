import type { ZodSchema } from 'zod'

export function parseWithSchema<TInput, TOutput>(
  schema: ZodSchema<TOutput, TInput>,
  payload: unknown,
) {
  const result = schema.safeParse(payload)

  if (!result.success) {
    return {
      ok: false as const,
      error: result.error.flatten(),
    }
  }

  return {
    ok: true as const,
    data: result.data,
  }
}
