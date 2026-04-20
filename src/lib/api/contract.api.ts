import apiClient from '../axios';

export interface Contract {
  id: string;
  jobId: string;
  job?: {
    id: string;
    title: string;
  };
  clientId: string;
  client?: {
    id: string;
    name: string;
  };
  freelancerId: string;
  freelancer?: {
    id: string;
    name: string;
  };
  proposalId: string;
  amount: number;
  status: 'pending' | 'active' | 'completed' | 'cancelled' | 'disputed';
  startDate: string;
  endDate?: string;
  createdAt: string;
}

export interface ContractData {
  jobId: string;
  proposalId: string;
  amount: number;
}

export interface ContractsResponse {
  contracts: Contract[];
  total: number;
}

export const getContracts = async (): Promise<Contract[]> => {
  const response = await apiClient.get<Contract[]>('/contracts');
  return response.data;
};

export const getMyContracts = async (): Promise<Contract[]> => {
  const response = await apiClient.get<Contract[]>('/contracts/my');
  return response.data;
};

export const getContract = async (contractId: string): Promise<Contract> => {
  const response = await apiClient.get<Contract>(`/contracts/${contractId}`);
  return response.data;
};

export const createContract = async (data: ContractData): Promise<Contract> => {
  const response = await apiClient.post<Contract>('/contracts', data);
  return response.data;
};

export const completeContract = async (contractId: string): Promise<Contract> => {
  const response = await apiClient.post<Contract>(`/contracts/${contractId}/complete`);
  return response.data;
};

export const cancelContract = async (contractId: string): Promise<Contract> => {
  const response = await apiClient.post<Contract>(`/contracts/${contractId}/cancel`);
  return response.data;
};

export const disputeContract = async (contractId: string, reason: string): Promise<Contract> => {
  const response = await apiClient.post<Contract>(`/contracts/${contractId}/dispute`, { reason });
  return response.data;
};