import z from 'zod';
import { baseEntitySchema } from './base-entity.schema.js';

const employAnalyticsSchema = z.object({
  score: z.number().min(0).max(100).describe('Performance score of the employee').default(0),
  tasksCompleted: z
    .array(z.string())
    .describe('List of task IDs completed by the employee')
    .default([]),
  bugsResolved: z
    .array(z.string())
    .describe('List of bug IDs resolved by the employee')
    .default([]),
  featuresImplemented: z
    .number()
    .default(0)
    .describe('Number of features implemented by the employee'),
  workTimeMins: z.number().default(0).describe('Total work time in minutes logged by the employee'),
});

export const employeeSchema = baseEntitySchema.extend({
  expertise: z.array(z.string()).describe('List of areas of expertise for the employee'),
  skills: z.array(z.string()).describe('List of skills the employee possesses'),
  personalityTraits: z.array(z.string()).describe('List of personality traits of the employee'),
  analytics: employAnalyticsSchema.describe('Analytics data related to the employee performance'),
});
