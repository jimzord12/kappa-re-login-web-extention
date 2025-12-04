import type { Feature, FeatureId } from '../../../schemas/feature.schema.js';
export const features: Record<FeatureId, Feature> = {
  F001: {
    id: 'F001-user-authentication',
    title: 'User Authentication',
    description: 'Implement user login and registration functionality.',
    status: 'in-progress',
    createdAt: '2025-12-03T15:27:14.535Z',
    updatedAt: '2025-12-03T15:27:14.535Z',
  },
  F002: {
    id: 'F002-payment-integration',
    title: 'Payment Integration',
    description: 'Integrate payment gateway for processing transactions.',
    status: 'planned',
    createdAt: '2025-12-03T15:27:14.535Z',
    updatedAt: '2025-12-03T15:27:14.535Z',
  },
};
