/* eslint-disable @typescript-eslint/no-explicit-any */
import apiClient from "../axios";

export interface Notification {
    id: string;
    userId: string;
    type: "job" | "proposal" | "payment" | "message" | "system";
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

type ApiEnvelope<T> = {
    success: boolean;
    message: string;
    data: T;
};

const mapNotification = (item: any): Notification => ({
    id: item.id,
    userId: item.userID,
    type: "system",
    title: item.title,
    message: item.message,
    read: item.isRead,
    createdAt: item.createdAt,
});

export const getNotifications = async (): Promise<NotificationsResponse> => {
    const response = await apiClient.get<ApiEnvelope<any[]>>("/notifications");
    const notifications = (response.data.data || []).map(mapNotification);

    return {
        notifications,
        total: notifications.length,
        unreadCount: notifications.filter((item) => !item.read).length,
    };
};

export const markAsRead = async (
    notificationId: string,
): Promise<Notification> => {
    const response = await apiClient.patch<ApiEnvelope<any>>(
        `/notifications/${notificationId}/read`,
    );
    return mapNotification(response.data.data);
};

export const markAllAsRead = async (): Promise<void> => {
    const current = await getNotifications();
    const unread = current.notifications.filter((item) => !item.read);
    await Promise.all(unread.map((item) => markAsRead(item.id)));
};

export const deleteNotification = async (
    notificationId: string,
): Promise<void> => {
    void notificationId;
};

export const getUnreadCount = async (): Promise<{ unreadCount: number }> => {
    const response = await getNotifications();
    return { unreadCount: response.unreadCount };
};
