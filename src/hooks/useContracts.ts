import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import * as contractApi from '@/lib/api/contract.api';

export const CONTRACT_QUERY_KEYS = {
  all: ['contracts'] as const,
  my: ['contracts', 'my'] as const,
  detail: (id: string) => ['contracts', id] as const,
};

export const useContracts = () => {
  return useQuery({
    queryKey: CONTRACT_QUERY_KEYS.all,
    queryFn: contractApi.getContracts,
  });
};

export const useMyContracts = () => {
  return useQuery({
    queryKey: CONTRACT_QUERY_KEYS.my,
    queryFn: contractApi.getMyContracts,
  });
};

export const useContract = (contractId: string) => {
  return useQuery({
    queryKey: CONTRACT_QUERY_KEYS.detail(contractId),
    queryFn: () => contractApi.getContract(contractId),
    enabled: !!contractId,
  });
};

export const useCompleteContract = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: contractApi.completeContract,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: CONTRACT_QUERY_KEYS.all });
    },
  });
};

export const useCancelContract = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: contractApi.cancelContract,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: CONTRACT_QUERY_KEYS.all });
    },
  });
};