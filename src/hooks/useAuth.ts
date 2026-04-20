import * as authApi from "@/lib/api/auth.api";
import { useAuthStore, type User } from "@/store/authStore";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";

export const AUTH_QUERY_KEY = ["auth", "me"];

const normalizeUserRole = (user?: User | null): User | null => {
    if (!user) {
        return null;
    }

    return {
        ...user,
        role: user.role.toUpperCase() as User["role"],
    };
};

export const useCurrentUser = () => {
    const { setUser } = useAuthStore();

    return useQuery({
        queryKey: AUTH_QUERY_KEY,
        queryFn: authApi.getCurrentUser,
        staleTime: 1000 * 60 * 5, // 5 minutes
        retry: false,
        select: (data) => {
            if (data) {
                setUser(normalizeUserRole(data));
            }
            return normalizeUserRole(data) || undefined;
        },
    });
};

export const useLogin = () => {
    const queryClient = useQueryClient();
    const router = useRouter();
    const { setUser, setSession } = useAuthStore();

    return useMutation({
        mutationFn: authApi.loginUser,
        onSuccess: (data) => {
            setUser(normalizeUserRole(data.user));
            setSession(data.session || data.token || null);
            queryClient.invalidateQueries({ queryKey: AUTH_QUERY_KEY });
            router.push("/dashboard");
        },
    });
};

export const useRegister = () => {
    const queryClient = useQueryClient();
    const router = useRouter();
    const { setUser, setSession } = useAuthStore();

    return useMutation({
        mutationFn: authApi.registerUser,
        onSuccess: (data) => {
            setUser(normalizeUserRole(data.user));
            setSession(data.session || data.token || null);
            queryClient.invalidateQueries({ queryKey: AUTH_QUERY_KEY });
            router.push("/verify-email");
        },
    });
};

export const useLogout = () => {
    const queryClient = useQueryClient();
    const router = useRouter();
    const { logout } = useAuthStore();

    return useMutation({
        mutationFn: authApi.logoutUser,
        onSuccess: () => {
            logout();
            queryClient.clear();
            router.push("/login");
        },
        onError: () => {
            // Even on error, logout locally
            logout();
            queryClient.clear();
            router.push("/login");
        },
    });
};

export const useForgotPassword = () => {
    return useMutation({
        mutationFn: authApi.forgotPassword,
    });
};

export const useResetPassword = () => {
    const router = useRouter();

    return useMutation({
        mutationFn: ({
            email,
            otp,
            password,
        }: {
            email: string;
            otp: string;
            password: string;
        }) => authApi.resetPassword(email, otp, password),
        onSuccess: () => {
            router.push("/login");
        },
    });
};

export const useVerifyEmail = () => {
    const router = useRouter();

    return useMutation({
        mutationFn: ({ email, otp }: { email: string; otp: string }) =>
            authApi.verifyEmail(email, otp),
        onSuccess: () => {
            router.push("/login");
        },
    });
};
