import apiClient from '../axios';

export interface Job {
  id: string;
  title: string;
  description: string;
  budget: number;
  duration: string;
  category: string;
  skills: string[];
  clientId: string;
  client?: {
    id: string;
    name: string;
    avatar?: string;
  };
  status: 'open' | 'in_progress' | 'completed' | 'cancelled';
  createdAt: string;
  updatedAt: string;
  proposalCount?: number;
}

export interface JobFilters {
  search?: string;
  category?: string;
  duration?: string;
  minBudget?: number;
  maxBudget?: number;
  skills?: string[];
  status?: 'open' | 'in_progress' | 'completed' | 'cancelled';
  page?: number;
  limit?: number;
}

export interface JobsResponse {
  jobs: Job[];
  total: number;
  page: number;
  totalPages: number;
}

export const getJobs = async (filters?: JobFilters): Promise<JobsResponse> => {
  const response = await apiClient.get<JobsResponse>('/jobs', { params: filters });
  return response.data;
};

export const getJob = async (jobId: string): Promise<Job> => {
  const response = await apiClient.get<Job>(`/jobs/${jobId}`);
  return response.data;
};

export const createJob = async (data: Omit<Job, 'id' | 'clientId' | 'status' | 'createdAt' | 'updatedAt' | 'proposalCount'>): Promise<Job> => {
  const response = await apiClient.post<Job>('/jobs', data);
  return response.data;
};

export const updateJob = async (jobId: string, data: Partial<Job>): Promise<Job> => {
  const response = await apiClient.patch<Job>(`/jobs/${jobId}`, data);
  return response.data;
};

export const deleteJob = async (jobId: string): Promise<void> => {
  await apiClient.delete(`/jobs/${jobId}`);
};

export const getMyJobs = async (status?: string): Promise<Job[]> => {
  const response = await apiClient.get<Job[]>('/jobs/my', { params: { status } });
  return response.data;
};