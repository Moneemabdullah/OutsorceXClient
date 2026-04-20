import apiClient from '../axios';

export interface Proposal {
  id: string;
  jobId: string;
  job?: {
    id: string;
    title: string;
  };
  freelancerId: string;
  freelancer?: {
    id: string;
    name: string;
    avatar?: string;
  };
  coverLetter: string;
  bidAmount: number;
  estimatedDuration: string;
  status: 'pending' | 'accepted' | 'rejected';
  createdAt: string;
}

export interface ProposalData {
  jobId: string;
  coverLetter: string;
  bidAmount: number;
  estimatedDuration: string;
}

export interface ProposalsResponse {
  proposals: Proposal[];
  total: number;
  page: number;
  totalPages: number;
}

export const getProposals = async (jobId?: string): Promise<Proposal[]> => {
  const response = await apiClient.get<Proposal[]>('/proposals', { 
    params: jobId ? { jobId } : undefined 
  });
  return response.data;
};

export const getMyProposals = async (): Promise<Proposal[]> => {
  const response = await apiClient.get<Proposal[]>('/proposals/my');
  return response.data;
};

export const getProposal = async (proposalId: string): Promise<Proposal> => {
  const response = await apiClient.get<Proposal>(`/proposals/${proposalId}`);
  return response.data;
};

export const createProposal = async (data: ProposalData): Promise<Proposal> => {
  const response = await apiClient.post<Proposal>('/proposals', data);
  return response.data;
};

export const updateProposal = async (proposalId: string, data: Partial<ProposalData>): Promise<Proposal> => {
  const response = await apiClient.patch<Proposal>(`/proposals/${proposalId}`, data);
  return response.data;
};

export const deleteProposal = async (proposalId: string): Promise<void> => {
  await apiClient.delete(`/proposals/${proposalId}`);
};

export const acceptProposal = async (proposalId: string): Promise<Proposal> => {
  const response = await apiClient.post<Proposal>(`/proposals/${proposalId}/accept`);
  return response.data;
};

export const rejectProposal = async (proposalId: string): Promise<Proposal> => {
  const response = await apiClient.post<Proposal>(`/proposals/${proposalId}/reject`);
  return response.data;
};