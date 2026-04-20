import { create } from 'zustand';

export type UserRole = 'client' | 'freelancer' | 'admin' | 'super_admin';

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
  setUser: (user) => set({ user, isAuthenticated: !!user }),
  setSession: (session) => {
    if (session) {
      localStorage.setItem('token', session);
    } else {
      localStorage.removeItem('token');
    }
    set({ session });
  },
  logout: () => {
    localStorage.removeItem('token');
    set({ user: null, session: null, isAuthenticated: false });
  },
}));
