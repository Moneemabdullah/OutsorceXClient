import apiClient from '../axios';

export interface Payment {
  id: string;
  contractId: string;
  amount: number;
  status: 'pending' | 'in_escrow' | 'released' | 'refunded';
  createdAt: string;
  releasedAt?: string;
}

export interface PaymentIntent {
  clientSecret: string;
  amount: number;
}

export interface PaymentsResponse {
  payments: Payment[];
  total: number;
  balance: number;
}

export const getPayments = async (): Promise<Payment[]> => {
  const response = await apiClient.get<Payment[]>('/payments');
  return response.data;
};

export const getMyPayments = async (): Promise<PaymentsResponse> => {
  const response = await apiClient.get<PaymentsResponse>('/payments/my');
  return response.data;
};

export const getPayment = async (paymentId: string): Promise<Payment> => {
  const response = await apiClient.get<Payment>(`/payments/${paymentId}`);
  return response.data;
};

export const createPaymentIntent = async (contractId: string, amount: number): Promise<PaymentIntent> => {
  const response = await apiClient.post<PaymentIntent>('/payments/intent', { contractId, amount });
  return response.data;
};

export const releasePayment = async (paymentId: string): Promise<Payment> => {
  const response = await apiClient.post<Payment>(`/payments/${paymentId}/release`);
  return response.data;
};

export const refundPayment = async (paymentId: string): Promise<Payment> => {
  const response = await apiClient.post<Payment>(`/payments/${paymentId}/refund`);
  return response.data;
};