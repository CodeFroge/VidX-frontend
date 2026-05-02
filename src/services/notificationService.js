import api from './axios';

// Get user notifications
export const getUserNotifications = async (params = {}) => {
    const response = await api.get('/notifications', { params });
    return response.data;
};

// Get unread notifications count
export const getUnreadCount = async () => {
    const response = await api.get('/notifications/unread-count');
    return response.data;
};

// Mark notification as read
export const markAsRead = async (notificationId) => {
    const response = await api.put(`/notifications/${notificationId}/read`);
    return response.data;
};

// Mark all notifications as read
export const markAllAsRead = async () => {
    const response = await api.put('/notifications/read-all');
    return response.data;
};

// Delete notification
export const deleteNotification = async (notificationId) => {
    const response = await api.delete(`/notifications/${notificationId}`);
    return response.data;
};

// Real-time notification polling (for demo purposes)
export const startNotificationPolling = (callback, interval = 30000) => {
    const poll = async () => {
        try {
            const { unreadCount } = await getUnreadCount();
            callback(unreadCount);
        } catch (error) {
            console.error('Notification polling error:', error);
        }
    };

    // Initial poll
    poll();

    // Set up interval
    const intervalId = setInterval(poll, interval);

    // Return cleanup function
    return () => clearInterval(intervalId);
};

export default {
    getUserNotifications,
    getUnreadCount,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    startNotificationPolling,
}; 