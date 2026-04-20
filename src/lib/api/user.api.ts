/* eslint-disable @typescript-eslint/no-explicit-any */
import apiClient from "../axios";

export interface User {
    id: string;
    email: string;
    name: string;
    role: "CLIENT" | "FREELANCER" | "ADMIN" | "SUPER_ADMIN";
    avatar?: string;
    createdAt?: string;
    updatedAt?: string;
}

export interface UserProfile {
    id: string;
    userId: string;
    title?: string;
    bio?: string;
    hourlyRate?: number;
    skills?: string[];
    portfolio?: string[];
    rating?: number;
    totalJobs?: number;
    completedJobs?: number;
    earnings?: number;
}

export interface UpdateProfileData {
    name?: string;
    title?: string;
    bio?: string;
    hourlyRate?: number;
    skills?: string[];
}

export interface DashboardSummary {
    role: string;
    totals?: Record<string, number>;
    stats?: Record<string, unknown>;
    chartData?: Record<string, unknown>;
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

const mapFreelancer = (item: any): User & { profile: UserProfile } => {
    const reviews = Array.isArray(item.reviews) ? item.reviews : [];
    const rating = reviews.length
        ? reviews.reduce(
              (sum: number, review: any) => sum + Number(review.rating || 0),
              0,
          ) / reviews.length
        : 0;

    return {
        id: item.id,
        email: item.user?.email,
        name: item.user?.name,
        role: item.user?.role,
        avatar: item.user?.image,
        createdAt: item.user?.createdAt,
        updatedAt: item.user?.updatedAt,
        profile: {
            id: item.id,
            userId: item.userID,
            title: item.expertise?.title || "Freelancer",
            bio: item.bio,
            hourlyRate: item.hourlyRate,
            skills: item.expertise?.title ? [item.expertise.title] : [],
            rating,
            totalJobs: reviews.length,
            completedJobs: reviews.length,
            earnings: undefined,
        },
    };
};

export const getUserProfile = async (userId: string): Promise<UserProfile> => {
    void userId;
    const response = await apiClient.get<ApiEnvelope<any>>("/profiles/me");
    const data = response.data.data;

    return {
        id: data.id,
        userId: data.userID,
        title: data.expertise?.title || "Profile",
        bio: data.bio,
        hourlyRate: data.hourlyRate,
        skills: data.expertise?.title ? [data.expertise.title] : [],
    };
};

export const updateUserProfile = async (
    userId: string,
    data: UpdateProfileData,
): Promise<UserProfile> => {
    void userId;
    const response = await apiClient.patch<ApiEnvelope<any>>("/profiles", {
        bio: data.bio,
        hourlyRate: data.hourlyRate,
        expertiseTitle: data.title,
    });

    const profile = response.data.data;
    return {
        id: profile.id,
        userId: profile.userID,
        title: profile.expertise?.title || data.title,
        bio: profile.bio,
        hourlyRate: profile.hourlyRate,
        skills: profile.expertise?.title
            ? [profile.expertise.title]
            : data.skills,
    };
};

export const getFreelancers = async (params?: {
    search?: string;
    skills?: string;
    category?: string;
    page?: number;
    limit?: number;
}) => {
    const response = await apiClient.get<ApiEnvelope<PaginatedResponse<any>>>(
        "/users/freelancers",
        {
            params: {
                searchTerm: params?.search,
                page: params?.page,
                limit: params?.limit,
            },
        },
    );

    const payload = response.data.data;

    return {
        users: (payload.data || []).map((item) => mapFreelancer(item)),
        total: payload.meta.total,
        page: payload.meta.page,
        totalPages: payload.meta.totalPages,
    };
};

export const getFreelancer = async (
    userId: string,
): Promise<User & { profile: UserProfile }> => {
    const response = await apiClient.get<ApiEnvelope<any>>(
        `/users/freelancers/${userId}`,
    );
    return mapFreelancer(response.data.data);
};

export const updateUser = async (
    userId: string,
    data: Partial<User>,
): Promise<User> => {
    void userId;
    const response = await apiClient.patch<ApiEnvelope<User>>("/users/me", {
        name: data.name,
        image: data.avatar,
    });
    return response.data.data;
};

export const getDashboard = async (): Promise<DashboardSummary> => {
    const response =
        await apiClient.get<ApiEnvelope<DashboardSummary>>("/users/dashboard");
    return response.data.data;
};
