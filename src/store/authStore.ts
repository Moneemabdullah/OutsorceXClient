import { create } from "zustand";

export type UserRole = "CLIENT" | "FREELANCER" | "ADMIN" | "SUPER_ADMIN";

const toUpperRole = (role: string): UserRole => role.toUpperCase() as UserRole;

export interface User {
    id: string;
    email: string;
    name: string;
    role: UserRole;
    avatar?: string;
}

interface AuthState {
    user: User | null;
    session: string | null;
    isAuthenticated: boolean;
    setUser: (user: User | null) => void;
    setSession: (session: string | null) => void;
    logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
    user: null,
    session: null,
    isAuthenticated: false,
    setUser: (user) =>
        set({
            user: user ? { ...user, role: toUpperRole(user.role) } : null,
            isAuthenticated: !!user,
        }),
    setSession: (session) => {
        if (typeof window !== "undefined") {
            if (session) {
                localStorage.setItem("token", session);
            } else {
                localStorage.removeItem("token");
            }
        }
        set({ session });
    },
    logout: () => {
        if (typeof window !== "undefined") {
            localStorage.removeItem("token");
        }
        set({ user: null, session: null, isAuthenticated: false });
    },
}));
