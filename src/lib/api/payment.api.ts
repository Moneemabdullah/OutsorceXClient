/* eslint-disable @typescript-eslint/no-explicit-any */
import apiClient from "../axios";

export interface Payment {
    id: string;
    contractId: string;
    amount: number;
    status: "pending" | "in_escrow" | "released" | "refunded";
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

type ApiEnvelope<T> = {
    success: boolean;
    message: string;
    data: T;
};

const mapPayment = (payment: any): Payment => ({
    id: payment.id,
    contractId: payment.contractID,
    amount: Number(payment.amount || 0),
    status: String(
        payment.status || "PENDING",
    ).toLowerCase() as Payment["status"],
    createdAt: payment.createdAt,
    releasedAt: payment.updatedAt,
});

export const getPayments = async (): Promise<Payment[]> => {
    return [];
};

export const getMyPayments = async (): Promise<PaymentsResponse> => {
    return {
        payments: [],
        total: 0,
        balance: 0,
    };
};

export const getPayment = async (paymentId: string): Promise<Payment> => {
    const payments = await getPayments();
    const payment = payments.find((item) => item.id === paymentId);
    if (!payment) {
        throw new Error("Payment not found");
    }
    return payment;
};

export const createPaymentIntent = async (
    contractId: string,
    amount: number,
): Promise<PaymentIntent> => {
    const response = await apiClient.post<ApiEnvelope<any>>("/payments", {
        contractID: contractId,
        amount,
    });

    return {
        clientSecret: response.data.data.id,
        amount: response.data.data.amount,
    };
};

export const releasePayment = async (paymentId: string): Promise<Payment> => {
    const response = await apiClient.patch<ApiEnvelope<any>>(
        `/payments/${paymentId}/release`,
    );
    return mapPayment(response.data.data);
};

export const refundPayment = async (paymentId: string): Promise<Payment> => {
    const response = await apiClient.post<Payment>(
        `/payments/${paymentId}/refund`,
    );
    return response.data;
};
