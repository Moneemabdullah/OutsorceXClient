import apiClient from '../axios';

export interface Notification {
  id: string;
  userId: string;
  type: 'job' | 'proposal' | 'payment' | 'message' | 'system';
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
  link?: string;
}

export interface NotificationsResponse {
  notifications: Notification[];
  total: number;
  unreadCount: number;
}

export const getNotifications = async (): Promise<NotificationsResponse> => {
  const response = await apiClient.get<NotificationsResponse>('/notifications');
  return response.data;
};

export const markAsRead = async (notificationId: string): Promise<Notification> => {
  const response = await apiClient.patch<Notification>(`/notifications/${notificationId}/read`);
  return response.data;
};

export const markAllAsRead = async (): Promise<void> => {
  await apiClient.patch('/notifications/read-all');
};

export const deleteNotification = async (notificationId: string): Promise<void> => {
  await apiClient.delete(`/notifications/${notificationId}`);
};

export const getUnreadCount = async (): Promise<{ unreadCount: number }> => {
  const response = await apiClient.get<{ unreadCount: number }>('/notifications/unread-count');
  return response.data;
};