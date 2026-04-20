/* eslint-disable @typescript-eslint/no-explicit-any */
import apiClient from "../axios";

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
    status: "pending" | "accepted" | "rejected";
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

type ApiEnvelope<T> = {
    success: boolean;
    message: string;
    data: T;
};

type PaginatedResponse<T> = {
    data: T[];
    meta: {
        total: number;
        page: number;
        totalPages: number;
    };
};

const mapProposal = (proposal: any): Proposal => ({
    id: proposal.id,
    jobId: proposal.jobID,
    job: proposal.job
        ? {
              id: proposal.job.id,
              title: proposal.job.title,
          }
        : undefined,
    freelancerId: proposal.freelancerID,
    freelancer: proposal.freelancer?.user
        ? {
              id: proposal.freelancer.user.id,
              name: proposal.freelancer.user.name,
              avatar: proposal.freelancer.user.image,
          }
        : undefined,
    coverLetter: proposal.coverLetter,
    bidAmount: proposal.bidAmount,
    estimatedDuration: "",
    status: String(
        proposal.status || "PENDING",
    ).toLowerCase() as Proposal["status"],
    createdAt: proposal.createdAt,
});

export const getProposals = async (jobId?: string): Promise<Proposal[]> => {
    const endpoint = jobId ? `/proposals/job/${jobId}` : "/proposals";
    const response =
        await apiClient.get<ApiEnvelope<PaginatedResponse<any>>>(endpoint);
    return (response.data.data.data || []).map(mapProposal);
};

export const getMyProposals = async (): Promise<Proposal[]> => {
    return getProposals();
};

export const getProposal = async (proposalId: string): Promise<Proposal> => {
    const proposals = await getProposals();
    const proposal = proposals.find((item) => item.id === proposalId);
    if (!proposal) {
        throw new Error("Proposal not found");
    }
    return proposal;
};

export const createProposal = async (data: ProposalData): Promise<Proposal> => {
    const response = await apiClient.post<ApiEnvelope<any>>("/proposals", {
        jobID: data.jobId,
        coverLetter: data.coverLetter,
        bidAmount: data.bidAmount,
    });
    return mapProposal(response.data.data);
};

export const updateProposal = async (
    proposalId: string,
    data: Partial<ProposalData>,
): Promise<Proposal> => {
    void data;
    return getProposal(proposalId);
};

export const deleteProposal = async (proposalId: string): Promise<void> => {
    void proposalId;
};

export const acceptProposal = async (proposalId: string): Promise<Proposal> => {
    const response = await apiClient.patch<ApiEnvelope<any>>(
        `/proposals/${proposalId}/accept`,
    );
    return mapProposal(response.data.data);
};

export const rejectProposal = async (proposalId: string): Promise<Proposal> => {
    return getProposal(proposalId);
};
