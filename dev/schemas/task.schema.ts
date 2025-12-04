import z from 'zod';
import { baseEntitySchema } from './base-entity.schema.js';
import { reviewsSchema } from './review.schema.js';

export const taskSchema = baseEntitySchema.extend({
  title: z.string(),
  description: z.string(),
  status: z.enum(['not_started', 'in_progress', 'done']).default('not_started'),
  assignedTo: z.string().optional().describe('ID of the developer/agent assigned to this task'),
  createdAt: z.string().default(() => new Date().toISOString()),
  updatedAt: z.string().default(() => new Date().toISOString()),
  reviews: z.array(reviewsSchema).optional().describe('List of reviews for the task'),
});

export type Task = z.infer<typeof taskSchema>;
