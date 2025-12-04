import z from 'zod';
import { baseEntitySchema } from './base-entity.schema.js';

export const featureIdSchema = z.string().regex(/^F\d{3}$/, {
  message: 'FeatureId must be of the form F### (e.g. F001)',
});

export type FeatureId = `F${number}${number}${number}`;

// TODO: Script to CRUD features in this file
export const featureSchema = baseEntitySchema.extend({
  title: z.string(),
  description: z.string(),
  status: z.enum(['planned', 'in-progress', 'completed', 'on-hold', 'cancelled', 'blocked']),
  blockedBy: z.array(z.string()).optional().describe('IDs of features blocking this one'),
  blocking: z.array(z.string()).optional().describe('IDs of features blocked by this one'),
  assignedTo: z.string().optional().describe('ID of the developer/agent assigned to this feature'),
});

export type Feature = z.infer<typeof featureSchema>;
