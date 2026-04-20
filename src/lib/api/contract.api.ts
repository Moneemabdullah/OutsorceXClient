/* eslint-disable @typescript-eslint/no-explicit-any */
import apiClient from "../axios";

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
    status: "pending" | "active" | "completed" | "cancelled" | "disputed";
    startDate: string;
    endDate?: string;
    createdAt: string;
}

export interface ContractData {
    proposalId: string;
    title: string;
    description?: string;
}

export interface ContractsResponse {
    contracts: Contract[];
    total: number;
}

type ApiEnvelope<T> = {
    success: boolean;
    message: string;
    data: T;
};

type PaginatedResponse<T> = {
    data: T[];
    meta: {
        total: number;
    };
};

const mapContract = (contract: any): Contract => ({
    id: contract.id,
    jobId: contract.jobID,
    job: contract.job
        ? {
              id: contract.job.id,
              title: contract.job.title,
          }
        : undefined,
    clientId: contract.clientID,
    client: contract.client?.user
        ? {
              id: contract.client.user.id,
              name: contract.client.user.name,
          }
        : undefined,
    freelancerId: contract.freelancerID,
    freelancer: contract.freelancer?.user
        ? {
              id: contract.freelancer.user.id,
              name: contract.freelancer.user.name,
          }
        : undefined,
    proposalId: contract.proposalID,
    amount: Number(contract.payment?.amount || 0),
    status: "active",
    startDate: contract.createdAt,
    createdAt: contract.createdAt,
});

export const getContracts = async (): Promise<Contract[]> => {
    const response =
        await apiClient.get<ApiEnvelope<PaginatedResponse<any>>>("/contracts");
    return (response.data.data.data || []).map(mapContract);
};

export const getMyContracts = async (): Promise<Contract[]> => {
    return getContracts();
};

export const getContract = async (contractId: string): Promise<Contract> => {
    const contracts = await getContracts();
    const contract = contracts.find((item) => item.id === contractId);
    if (!contract) {
        throw new Error("Contract not found");
    }
    return contract;
};

export const createContract = async (data: ContractData): Promise<Contract> => {
    const response = await apiClient.post<ApiEnvelope<any>>("/contracts", {
        proposalID: data.proposalId,
        title: data.title,
        description: data.description,
    });
    return mapContract(response.data.data);
};

export const completeContract = async (
    contractId: string,
): Promise<Contract> => {
    return getContract(contractId);
};

export const cancelContract = async (contractId: string): Promise<Contract> => {
    return getContract(contractId);
};

export const disputeContract = async (
    contractId: string,
    reason: string,
): Promise<Contract> => {
    void reason;
    return getContract(contractId);
};
