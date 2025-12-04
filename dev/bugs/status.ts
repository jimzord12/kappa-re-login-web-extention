import type { Bug } from '../schemas/bug.schema.js';

export const bugsIndex: Bug[] = [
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
    directory: 'open',
  },
];
