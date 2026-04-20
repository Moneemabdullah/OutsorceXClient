import { useQuery } from '@tanstack/react-query';
import * as userApi from '@/lib/api/user.api';

export const USER_QUERY_KEYS = {
  all: ['users'] as const,
  freelancers: (params?: Record<string, unknown>) => [...USER_QUERY_KEYS.all, 'freelancers', params] as const,
  profile: (userId: string) => [...USER_QUERY_KEYS.all, 'profile', userId] as const,
  me: ['users', 'me'] as const,
};

export const useFreelancers = (params?: {
  search?: string;
  skills?: string;
  category?: string;
  page?: number;
  limit?: number;
}) => {
  return useQuery({
    queryKey: USER_QUERY_KEYS.freelancers(params),
    queryFn: () => userApi.getFreelancers(params),
  });
};

export const useFreelancer = (userId: string) => {
  return useQuery({
    queryKey: USER_QUERY_KEYS.profile(userId),
    queryFn: () => userApi.getFreelancer(userId),
    enabled: !!userId,
  });
};

export const useUserProfile = (userId: string) => {
  return useQuery({
    queryKey: USER_QUERY_KEYS.profile(userId),
    queryFn: () => userApi.getUserProfile(userId),
    enabled: !!userId,
  });
};

export const useUpdateUserProfile = () => {
  return {
    mutate: userApi.updateUserProfile,
  };
};