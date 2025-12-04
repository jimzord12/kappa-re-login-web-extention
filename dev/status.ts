import type { ProjectState } from './schemas/project-state.schema.js';

export const projectState: ProjectState = {
  id: 'c81b6314-03ef-49fb-9eeb-8e807d5959fb',
  title: 'Kappa Re-Login Web Extension',
  description: 'A web extension to manage re-login prompts efficiently.',
  createdAt: new Date('2024-01-15T10:00:00Z').toISOString(),
  updatedAt: new Date('2024-06-10T15:30:00Z').toISOString(),
  currentWork: {
    activeFeature: 'F001-user-authentication',
  },
  stats: {
    features: ['F001', 'F002'],
    completedFeatures: ['F001'],
    totalTasks: 10,
    completedTasks: 4,
  },
};
