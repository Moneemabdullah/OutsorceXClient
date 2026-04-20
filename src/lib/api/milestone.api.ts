/* eslint-disable @typescript-eslint/no-explicit-any */
import apiClient from "../axios";

export interface Milestone {
    id: string;
    contractId: string;
    title: string;
    description: string;
    amount: number;
    status: "pending" | "in_progress" | "submitted" | "completed";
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

type ApiEnvelope<T> = {
    success: boolean;
    message: string;
    data: T;
};

const mapMilestone = (milestone: any): Milestone => ({
    id: milestone.id,
    contractId: "",
    title: milestone.title,
    description: milestone.description || "",
    amount: milestone.amount,
    status: String(
        milestone.milestoneStatus || "NOT_STARTED",
    ).toLowerCase() as Milestone["status"],
    dueDate: milestone.dueDate,
    createdAt: milestone.createdAt,
    completedAt: milestone.updatedAt,
});

export const getMilestones = async (
    contractId?: string,
): Promise<Milestone[]> => {
    if (!contractId) {
        return [];
    }

    const response = await apiClient.get<ApiEnvelope<any[]>>(
        `/milestones/contract/${contractId}`,
    );
    return (response.data.data || []).map((milestone) => ({
        ...mapMilestone(milestone),
        contractId,
    }));
};

export const getMyMilestones = async (): Promise<Milestone[]> => {
    return [];
};

export const createMilestone = async (
    data: MilestoneData,
): Promise<Milestone> => {
    const response = await apiClient.post<ApiEnvelope<any>>("/milestones", {
        contractID: data.contractId,
        title: data.title,
        description: data.description,
        amount: data.amount,
        dueDate: data.dueDate,
    });
    return {
        ...mapMilestone(response.data.data),
        contractId: data.contractId,
    };
};

export const submitMilestone = async (
    milestoneId: string,
): Promise<Milestone> => {
    const response = await apiClient.patch<ApiEnvelope<any>>(
        `/milestones/${milestoneId}/status`,
        {
            milestoneStatus: "IN_PROGRESS",
        },
    );
    return mapMilestone(response.data.data);
};

export const approveMilestone = async (
    milestoneId: string,
): Promise<Milestone> => {
    const response = await apiClient.patch<ApiEnvelope<any>>(
        `/milestones/${milestoneId}/status`,
        {
            milestoneStatus: "COMPLETED",
        },
    );
    return mapMilestone(response.data.data);
};
