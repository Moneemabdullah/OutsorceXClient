/* eslint-disable @typescript-eslint/no-explicit-any */
import apiClient from "../axios";

export interface LoginCredentials {
    email: string;
    password: string;
}

export interface RegisterData {
    name: string;
    email: string;
    password: string;
    role: "CLIENT" | "FREELANCER";
}

export interface AuthResponse {
    user: {
        id: string;
        email: string;
        name: string;
        role: "CLIENT" | "FREELANCER" | "ADMIN" | "SUPER_ADMIN";
        avatar?: string;
    };
    token: string;
    session?: string;
    message?: string;
}

type ApiEnvelope<T> = {
    success: boolean;
    message: string;
    data: T;
};

const extractAuthResponse = (payload: unknown): AuthResponse => {
    const data = payload as any;
    const root = data?.data ?? data;
    const user = root?.user ?? root;
    const token =
        root?.token ?? root?.accessToken ?? root?.session?.token ?? "";
    const session =
        root?.session?.token ?? root?.session ?? root?.accessToken ?? null;

    return {
        user: {
            id: user?.id,
            email: user?.email,
            name: user?.name,
            role: user?.role,
            avatar: user?.avatar ?? user?.image,
        },
        token,
        session: session || undefined,
        message: data?.message,
    };
};

export const loginUser = async (
    data: LoginCredentials,
): Promise<AuthResponse> => {
    const response = await apiClient.post<ApiEnvelope<unknown>>(
        "/auth/login",
        data,
    );
    return extractAuthResponse(response.data);
};

export const registerUser = async (
    data: RegisterData,
): Promise<AuthResponse> => {
    const response = await apiClient.post<ApiEnvelope<unknown>>(
        "/auth/register",
        data,
    );
    return extractAuthResponse(response.data);
};

export const logoutUser = async (): Promise<void> => {
    await apiClient.post("/auth/logout");
};

export const getCurrentUser = async () => {
    const response =
        await apiClient.get<ApiEnvelope<AuthResponse["user"]>>("/auth/me");
    return response.data.data;
};

export const forgotPassword = async (email: string) => {
    const response = await apiClient.post("/auth/forgot-password", { email });
    return response.data;
};

export const resetPassword = async (
    email: string,
    otp: string,
    password: string,
) => {
    const response = await apiClient.post("/auth/reset-password", {
        email,
        otp,
        password,
    });
    return response.data;
};

export const verifyEmail = async (email: string, otp: string) => {
    const response = await apiClient.post("/auth/verify-email", {
        email,
        otp,
    });

    return response.data;
};

export const getGoogleOAuthUrl = async (): Promise<string> => {
    const response =
        await apiClient.get<ApiEnvelope<{ url: string }>>("/auth/google");
    return response.data.data.url;
};
