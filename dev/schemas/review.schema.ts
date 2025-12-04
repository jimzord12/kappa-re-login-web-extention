import z from 'zod';
import { baseEntitySchema } from './base-entity.schema.js';

export const reviewsSchema = baseEntitySchema.extend({
  reviewerId: z.string().describe('ID of the reviewer'),
  comments: z.string().describe('Review comments'),
  approved: z.boolean().describe('Whether the task was approved or not'),
  reviewedAt: z.string().default(() => new Date().toISOString()),
});

export type Review = z.infer<typeof reviewsSchema>;
