import apiClient from '../axios';

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'client' | 'freelancer' | 'admin' | 'super_admin';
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

export const getUserProfile = async (userId: string): Promise<UserProfile> => {
  const response = await apiClient.get(`/users/${userId}/profile`);
  return response.data;
};

export const updateUserProfile = async (userId: string, data: UpdateProfileData): Promise<UserProfile> => {
  const response = await apiClient.patch(`/users/${userId}/profile`, data);
  return response.data;
};

export const getFreelancers = async (params?: { 
  search?: string; 
  skills?: string; 
  category?: string;
  page?: number;
  limit?: number;
}) => {
  const response = await apiClient.get('/users/freelancers', { params });
  return response.data;
};

export const getFreelancer = async (userId: string): Promise<User & { profile: UserProfile }> => {
  const response = await apiClient.get(`/users/${userId}`);
  return response.data;
};

export const updateUser = async (userId: string, data: Partial<User>): Promise<User> => {
  const response = await apiClient.patch(`/users/${userId}`, data);
  return response.data;
};