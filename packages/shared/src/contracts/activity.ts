import { z } from 'zod'

import type { ActivityItem } from '../types'
import { activityItemSchema } from '../schemas'

export interface CreateActivityRequest {
  item: ActivityItem
}

export interface ActivityListResponse {
  items: ActivityItem[]
}

export const createActivityRequestSchema = z
  .object({
    item: activityItemSchema,
  })
  .strict()

export const activityListResponseSchema = z
  .object({
    items: z.array(activityItemSchema),
  })
  .strict()
