import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

export const queryKeys = {
  jobs: {
    all: ['jobs'] as const,
    list: (params?: Record<string, unknown>) => [...queryKeys.jobs.all, 'list', params] as const,
    detail: (id: string) => [...queryKeys.jobs.all, 'detail', id] as const,
  },
  freelancers: {
    all: ['freelancers'] as const,
    list: (params?: Record<string, unknown>) => [...queryKeys.freelancers.all, 'list', params] as const,
    detail: (id: string) => [...queryKeys.freelancers.all, 'detail', id] as const,
  },
  proposals: {
    all: ['proposals'] as const,
    list: (jobId: string) => [...queryKeys.proposals.all, 'list', jobId] as const,
  },
  contracts: {
    all: ['contracts'] as const,
    list: () => [...queryKeys.contracts.all, 'list'] as const,
    detail: (id: string) => [...queryKeys.contracts.all, 'detail', id] as const,
  },
  messages: {
    all: ['messages'] as const,
    conversation: (conversationId: string) => [...queryKeys.messages.all, 'conversation', conversationId] as const,
  },
  notifications: {
    all: ['notifications'] as const,
  },
  user: {
    profile: ['user', 'profile'] as const,
  },
};
