import type apiClient from './client';

/**
 * Central registry for all API endpoints
 * Enables dynamic API configuration and connection
 */

type HTTPMethod = 'get' | 'post' | 'put' | 'delete' | 'patch';

interface APIEndpoint {
  method: HTTPMethod;
  path: string;
  description?: string;
}

interface APIOperation {
  endpoint: APIEndpoint;
  isArray?: boolean; // For responses that return arrays
  isMutation?: boolean; // For POST/PUT/DELETE operations
}

/**
 * API Registry - Define all endpoints in one place
 * This allows dynamic generation of hooks and services
 */
export const apiRegistry = {
  // Auth endpoints
  auth: {
    login: {
      endpoint: { method: 'post' as HTTPMethod, path: '/auth/login' },
      isMutation: true,
    },
    register: {
      endpoint: { method: 'post' as HTTPMethod, path: '/auth/register' },
      isMutation: true,
    },
    getCurrentUser: {
      endpoint: { method: 'get' as HTTPMethod, path: '/auth/me' },
    },
    changePassword: {
      endpoint: { method: 'post' as HTTPMethod, path: '/auth/change-password' },
      isMutation: true,
    },
  },

  // Candidates endpoints
  candidates: {
    list: {
      endpoint: { method: 'get' as HTTPMethod, path: '/candidates/' },
      isArray: true,
    },
    get: {
      endpoint: { method: 'get' as HTTPMethod, path: '/candidates/{id}' },
    },
    create: {
      endpoint: { method: 'post' as HTTPMethod, path: '/candidates/' },
      isMutation: true,
    },
    update: {
      endpoint: { method: 'put' as HTTPMethod, path: '/candidates/{id}' },
      isMutation: true,
    },
    delete: {
      endpoint: { method: 'delete' as HTTPMethod, path: '/candidates/{id}' },
      isMutation: true,
    },
    uploadResume: {
      endpoint: { method: 'post' as HTTPMethod, path: '/candidates/{id}/resume' },
      isMutation: true,
    },
    stats: {
      endpoint: { method: 'get' as HTTPMethod, path: '/candidates/stats' },
    },
  },

  // Jobs endpoints
  jobs: {
    list: {
      endpoint: { method: 'get' as HTTPMethod, path: '/jobs/' },
      isArray: true,
    },
    get: {
      endpoint: { method: 'get' as HTTPMethod, path: '/jobs/{id}' },
    },
    create: {
      endpoint: { method: 'post' as HTTPMethod, path: '/jobs/' },
      isMutation: true,
    },
    update: {
      endpoint: { method: 'put' as HTTPMethod, path: '/jobs/{id}' },
      isMutation: true,
    },
    delete: {
      endpoint: { method: 'delete' as HTTPMethod, path: '/jobs/{id}' },
      isMutation: true,
    },
    stats: {
      endpoint: { method: 'get' as HTTPMethod, path: '/jobs/stats' },
    },
  },

  // Interviews endpoints
  interviews: {
    list: {
      endpoint: { method: 'get' as HTTPMethod, path: '/interviews/' },
      isArray: true,
    },
    get: {
      endpoint: { method: 'get' as HTTPMethod, path: '/interviews/{id}' },
    },
    create: {
      endpoint: { method: 'post' as HTTPMethod, path: '/interviews/' },
      isMutation: true,
    },
    update: {
      endpoint: { method: 'put' as HTTPMethod, path: '/interviews/{id}' },
      isMutation: true,
    },
    delete: {
      endpoint: { method: 'delete' as HTTPMethod, path: '/interviews/{id}' },
      isMutation: true,
    },
    feedback: {
      endpoint: { method: 'get' as HTTPMethod, path: '/interviews/{id}/feedback' },
      isArray: true,
    },
  },

  // Feedback endpoints
  feedback: {
    create: {
      endpoint: { method: 'post' as HTTPMethod, path: '/feedback/' },
      isMutation: true,
    },
    update: {
      endpoint: { method: 'put' as HTTPMethod, path: '/feedback/{id}' },
      isMutation: true,
    },
    delete: {
      endpoint: { method: 'delete' as HTTPMethod, path: '/feedback/{id}' },
      isMutation: true,
    },
  },

  // Dashboard endpoints
  dashboard: {
    stats: {
      endpoint: { method: 'get' as HTTPMethod, path: '/dashboard/stats' },
    },
    activity: {
      endpoint: { method: 'get' as HTTPMethod, path: '/dashboard/activity' },
      isArray: true,
    },
    trends: {
      endpoint: { method: 'get' as HTTPMethod, path: '/dashboard/trends' },
      isArray: true,
    },
    pipeline: {
      endpoint: { method: 'get' as HTTPMethod, path: '/dashboard/pipeline' },
      isArray: true,
    },
  },

  // Users endpoints
  users: {
    list: {
      endpoint: { method: 'get' as HTTPMethod, path: '/users/' },
      isArray: true,
    },
    get: {
      endpoint: { method: 'get' as HTTPMethod, path: '/users/{id}' },
    },
    update: {
      endpoint: { method: 'put' as HTTPMethod, path: '/users/{id}' },
      isMutation: true,
    },
  },
} as const;

/**
 * Helper function to get all endpoints for a resource
 */
export function getResourceEndpoints(resource: keyof typeof apiRegistry) {
  return apiRegistry[resource];
}

/**
 * Helper function to build path with parameters
 */
export function buildPath(path: string, params?: Record<string, any>): string {
  let result = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      result = result.replace(`{${key}}`, String(value));
    });
  }
  return result;
}
