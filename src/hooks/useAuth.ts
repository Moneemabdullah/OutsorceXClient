import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import * as authApi from '@/lib/api/auth.api';
import { useAuthStore, type User } from '@/store/authStore';

export const AUTH_QUERY_KEY = ['auth', 'me'];

export const useCurrentUser = () => {
  const { setUser, setSession } = useAuthStore();
  
  return useQuery({
    queryKey: AUTH_QUERY_KEY,
    queryFn: authApi.getCurrentUser,
    staleTime: 1000 * 60 * 5, // 5 minutes
    retry: false,
    select: (data) => {
      // Store user in Zustand when data is fetched
      if (data?.user) {
        setUser(data.user);
        setSession(data.token);
      }
      return data?.user as User | undefined;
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
      setUser(data.user);
      setSession(data.token);
      queryClient.invalidateQueries({ queryKey: AUTH_QUERY_KEY });
      router.push('/dashboard');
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
      setUser(data.user);
      setSession(data.token);
      queryClient.invalidateQueries({ queryKey: AUTH_QUERY_KEY });
      router.push('/dashboard');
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
      router.push('/login');
    },
    onError: () => {
      // Even on error, logout locally
      logout();
      queryClient.clear();
      router.push('/login');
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
    mutationFn: ({ token, password }: { token: string; password: string }) => 
      authApi.resetPassword(token, password),
    onSuccess: () => {
      router.push('/login');
    },
  });
};