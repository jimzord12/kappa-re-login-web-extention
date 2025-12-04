import { z } from 'zod';
import { baseEntitySchema } from './base-entity.schema.js';

export const bugSchema = baseEntitySchema.extend({
  title: z.string(),
  status: z.enum(['new', 'in_progress', 'closed', 'reopened']).default('new'),
  severity: z.enum(['critical', 'high', 'medium', 'low']),
  priority: z.enum(['P0', 'P1', 'P2', 'P3']),
  reporter: z.string(),
  assignee: z.string().nullable(),
  directory: z.enum(['open', 'in-progress', 'closed']).default('open'),
  filePath: z.string(),
  relatedTask: z.string().nullable(), // Links to a Task if applicable
});

export type Bug = z.infer<typeof bugSchema>;
export type BugCreate = Omit<
  Bug,
  'id' | 'status' | 'directory' | 'assignee' | 'createdAt' | 'updatedAt'
>;

/**
 * Example bug entries

export const bugsIndex: z.infer<typeof BugSchema>[] = [
  {
    id: 'BUG-001',
    title: 'Login button becomes unresponsive after 5 failed attempts',
    status: 'in_progress',
    severity: 'critical',
    priority: 'P0',
    reporter: 'QA-Team',
    assignee: 'dev1',
    filePath: 'docs/bugs/in_progress/BUG-001.md',
    relatedTask: 'T001',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

*/
