/* eslint-disable @typescript-eslint/no-explicit-any */
import apiClient from "../axios";

export interface Job {
    id: string;
    title: string;
    description: string;
    budget: number;
    duration: string;
    category: string;
    skills: string[];
    clientId: string;
    client?: {
        id: string;
        name: string;
        avatar?: string;
    };
    status: "open" | "in_progress" | "completed" | "cancelled";
    createdAt: string;
    updatedAt: string;
    proposalCount?: number;
}

export interface JobFilters {
    search?: string;
    category?: string;
    duration?: string;
    minBudget?: number;
    maxBudget?: number;
    skills?: string[];
    status?: "open" | "in_progress" | "completed" | "cancelled";
    page?: number;
    limit?: number;
}

export interface JobsResponse {
    jobs: Job[];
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
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    };
};

const mapJob = (job: any): Job => ({
    id: job.id,
    title: job.title,
    description: job.description || "",
    budget: Number(job.budget || 0),
    duration: "flexible",
    category: job.category?.title || "General",
    skills: [],
    clientId: job.ownerID,
    client: job.owner?.user
        ? {
              id: job.owner.user.id,
              name: job.owner.user.name,
              avatar: job.owner.user.image,
          }
        : undefined,
    status: "open",
    createdAt: job.createdAt,
    updatedAt: job.updatedAt,
    proposalCount: Array.isArray(job.proposals)
        ? job.proposals.length
        : undefined,
});

export const getJobs = async (filters?: JobFilters): Promise<JobsResponse> => {
    const response = await apiClient.get<ApiEnvelope<PaginatedResponse<any>>>(
        "/jobs",
        { params: filters },
    );
    const payload = response.data.data;

    return {
        jobs: (payload.data || []).map(mapJob),
        total: payload.meta.total,
        page: payload.meta.page,
        totalPages: payload.meta.totalPages,
    };
};

export const getJob = async (jobId: string): Promise<Job> => {
    const response = await apiClient.get<ApiEnvelope<any>>(`/jobs/${jobId}`);
    return mapJob(response.data.data);
};

export const createJob = async (
    data: Omit<
        Job,
        | "id"
        | "clientId"
        | "status"
        | "createdAt"
        | "updatedAt"
        | "proposalCount"
    >,
): Promise<Job> => {
    const response = await apiClient.post<ApiEnvelope<any>>("/jobs", {
        title: data.title,
        description: data.description,
        budget: data.budget,
        categoryID: (data as any).categoryID || data.category,
    });
    return mapJob(response.data.data);
};

export const updateJob = async (
    jobId: string,
    data: Partial<Job>,
): Promise<Job> => {
    const response = await apiClient.patch<ApiEnvelope<any>>(`/jobs/${jobId}`, {
        title: data.title,
        description: data.description,
        budget: data.budget,
        categoryID: (data as any).categoryID || data.category,
    });
    return mapJob(response.data.data);
};

export const deleteJob = async (jobId: string): Promise<void> => {
    await apiClient.delete(`/jobs/${jobId}`);
};

export const getMyJobs = async (status?: string): Promise<Job[]> => {
    const me = await apiClient.get<ApiEnvelope<any>>("/auth/me");
    const clientProfileId = me.data.data?.clients?.[0]?.id;

    const response = await getJobs({
        ...(status ? { status: status as JobFilters["status"] } : {}),
        ...(clientProfileId ? ({ ownerID: clientProfileId } as any) : {}),
    });

    return response.jobs;
};
