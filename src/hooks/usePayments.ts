import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import * as paymentApi from '@/lib/api/payment.api';

export const PAYMENT_QUERY_KEYS = {
  all: ['payments'] as const,
  my: ['payments', 'my'] as const,
};

export const usePayments = () => {
  return useQuery({
    queryKey: PAYMENT_QUERY_KEYS.all,
    queryFn: paymentApi.getPayments,
  });
};

export const useMyPayments = () => {
  return useQuery({
    queryKey: PAYMENT_QUERY_KEYS.my,
    queryFn: paymentApi.getMyPayments,
  });
};

export const useReleasePayment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: paymentApi.releasePayment,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: PAYMENT_QUERY_KEYS.all });
    },
  });
};

export const useRefundPayment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: paymentApi.refundPayment,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: PAYMENT_QUERY_KEYS.all });
    },
  });
};