import { z } from 'zod';
import { baseEntitySchema } from './base-entity.schema.js';
import { type FeatureId, featureIdSchema } from './feature.schema.js';

export const projectStateSchema = baseEntitySchema.extend({
  id: z.uuidv4(),
  title: z.string().max(60).min(10),
  description: z.string().max(300).min(10),
  currentWork: z.object({
    activeFeature: featureIdSchema, // e.g., "F001"
  }),
  stats: z
    .object({
      features: z.array(featureIdSchema), // "F001", "F002", etc.
      completedFeatures: z.array(featureIdSchema), // subset of features, e.g., ["F001"]
      totalTasks: z.number().default(0),
      completedTasks: z.number().default(0),
    })
    .refine(
      data =>
        data.completedFeatures.length <= data.features.length &&
        data.completedFeatures.every(cf => data.features.every(f => f === cf)),
      {
        message:
          'completedFeatures must be less than or equal to totalFeatures and all completedFeatures must be in features',
        path: ['completedFeatures'],
      }
    ),
});

export type ProjectState = z.infer<typeof projectStateSchema> & {
  stats: { features: FeatureId[]; completedFeatures: FeatureId[] };
};
