import apiClient from '../axios';

export interface Milestone {
  id: string;
  contractId: string;
  title: string;
  description: string;
  amount: number;
  status: 'pending' | 'in_progress' | 'submitted' | 'completed';
  dueDate?: string;
  completedAt?: string;
  createdAt: string;
}

export interface MilestoneData {
  contractId: string;
  title: string;
  description: string;
  amount: number;
  dueDate?: string;
}

export const getMilestones = async (contractId?: string): Promise<Milestone[]> => {
  const response = await apiClient.get<Milestone[]>('/milestones', { 
    params: contractId ? { contractId } : undefined 
  });
  return response.data;
};

export const getMyMilestones = async (): Promise<Milestone[]> => {
  const response = await apiClient.get<Milestone[]>('/milestones/my');
  return response.data;
};

export const createMilestone = async (data: MilestoneData): Promise<Milestone> => {
  const response = await apiClient.post<Milestone>('/milestones', data);
  return response.data;
};

export const submitMilestone = async (milestoneId: string): Promise<Milestone> => {
  const response = await apiClient.post<Milestone>(`/milestones/${milestoneId}/submit`);
  return response.data;
};

export const approveMilestone = async (milestoneId: string): Promise<Milestone> => {
  const response = await apiClient.post<Milestone>(`/milestones/${milestoneId}/approve`);
  return response.data;
};