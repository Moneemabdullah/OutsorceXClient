import * as proposalApi from "@/lib/api/proposal.api";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const PROPOSAL_QUERY_KEYS = {
    all: ["proposals"] as const,
    my: ["proposals", "my"] as const,
    job: (jobId: string) => ["proposals", "job", jobId] as const,
};

export const useProposals = (jobId?: string) => {
    return useQuery({
        queryKey: jobId
            ? PROPOSAL_QUERY_KEYS.job(jobId)
            : PROPOSAL_QUERY_KEYS.all,
        queryFn: () => proposalApi.getProposals(jobId),
    });
};

export const useMyProposals = () => {
    return useQuery({
        queryKey: PROPOSAL_QUERY_KEYS.my,
        queryFn: proposalApi.getMyProposals,
    });
};

export const useJobProposals = (jobId: string) => {
    return useQuery({
        queryKey: PROPOSAL_QUERY_KEYS.job(jobId),
        queryFn: () => proposalApi.getProposals(jobId),
        enabled: !!jobId,
    });
};

export const useCreateProposal = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: proposalApi.createProposal,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: PROPOSAL_QUERY_KEYS.all,
            });
        },
    });
};

export const useAcceptProposal = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: proposalApi.acceptProposal,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: PROPOSAL_QUERY_KEYS.all,
            });
        },
    });
};

export const useRejectProposal = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: proposalApi.rejectProposal,
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: PROPOSAL_QUERY_KEYS.all,
            });
        },
    });
};
