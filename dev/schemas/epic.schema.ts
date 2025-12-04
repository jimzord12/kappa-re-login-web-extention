import z from 'zod';
import { baseEntitySchema } from '../schemas/base-entity.schema.js';
import { featureIdSchema } from './feature.schema.js';

export const epicSchema = baseEntitySchema.extend({
  title: z.string().max(60).min(10),
  description: z.string().max(250).min(10),
  status: z.enum(['not_started', 'in_progress', 'done']).default('not_started'),
  features: z.array(featureIdSchema).describe('List of feature IDs associated with this epic'),
});
