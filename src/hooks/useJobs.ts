import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import * as jobApi from '@/lib/api/job.api';

export const JOB_QUERY_KEYS = {
  all: ['jobs'] as const,
  list: (filters?: Record<string, unknown>) => [...JOB_QUERY_KEYS.all, 'list', filters] as const,
  detail: (jobId: string) => [...JOB_QUERY_KEYS.all, 'detail', jobId] as const,
  myJobs: (status?: string) => [...JOB_QUERY_KEYS.all, 'my', status] as const,
};

export const useJobs = (filters?: {
  search?: string;
  category?: string;
  duration?: string;
  page?: number;
  limit?: number;
}) => {
  return useQuery({
    queryKey: JOB_QUERY_KEYS.list(filters),
    queryFn: () => jobApi.getJobs(filters),
  });
};

export const useJob = (jobId: string) => {
  return useQuery({
    queryKey: JOB_QUERY_KEYS.detail(jobId),
    queryFn: () => jobApi.getJob(jobId),
    enabled: !!jobId,
  });
};

export const useMyJobs = (status?: string) => {
  return useQuery({
    queryKey: JOB_QUERY_KEYS.myJobs(status),
    queryFn: () => jobApi.getMyJobs(status),
  });
};

export const useCreateJob = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: jobApi.createJob,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: JOB_QUERY_KEYS.all });
    },
  });
};

export const useUpdateJob = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ jobId, data }: { jobId: string; data: Partial<jobApi.Job> }) =>
      jobApi.updateJob(jobId, data),
    onSuccess: (_, { jobId }) => {
      queryClient.invalidateQueries({ queryKey: JOB_QUERY_KEYS.detail(jobId) });
      queryClient.invalidateQueries({ queryKey: JOB_QUERY_KEYS.myJobs() });
    },
  });
};

export const useDeleteJob = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: jobApi.deleteJob,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: JOB_QUERY_KEYS.all });
      queryClient.invalidateQueries({ queryKey: JOB_QUERY_KEYS.myJobs() });
    },
  });
};