import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    notifications: [],
    unreadCount: 0,
    loading: false,
    error: null,
    pagination: {},
};

const notificationSlice = createSlice({
    name: 'notifications',
    initialState,
    reducers: {
        fetchNotificationsStart(state) {
            state.loading = true;
            state.error = null;
        },
        fetchNotificationsSuccess(state, action) {
            state.loading = false;
            state.notifications = action.payload.notifications;
            state.unreadCount = action.payload.unreadCount;
            state.pagination = action.payload.pagination;
        },
        fetchNotificationsFailure(state, action) {
            state.loading = false;
            state.error = action.payload;
        },
        updateUnreadCount(state, action) {
            state.unreadCount = action.payload;
        },
        markAsRead(state, action) {
            const notificationId = action.payload;
            const notification = state.notifications.find(n => n._id === notificationId);
            if (notification && !notification.isRead) {
                notification.isRead = true;
                state.unreadCount = Math.max(0, state.unreadCount - 1);
            }
        },
        markAllAsRead(state) {
            state.notifications.forEach(notification => {
                notification.isRead = true;
            });
            state.unreadCount = 0;
        },
        addNotification(state, action) {
            state.notifications.unshift(action.payload);
            if (!action.payload.isRead) {
                state.unreadCount += 1;
            }
        },
        removeNotification(state, action) {
            const notificationId = action.payload;
            const notification = state.notifications.find(n => n._id === notificationId);
            if (notification && !notification.isRead) {
                state.unreadCount = Math.max(0, state.unreadCount - 1);
            }
            state.notifications = state.notifications.filter(n => n._id !== notificationId);
        },
        clearNotifications(state) {
            state.notifications = [];
            state.unreadCount = 0;
            state.pagination = {};
        },
    },
});

export const {
    fetchNotificationsStart,
    fetchNotificationsSuccess,
    fetchNotificationsFailure,
    updateUnreadCount,
    markAsRead,
    markAllAsRead,
    addNotification,
    removeNotification,
    clearNotifications,
} = notificationSlice.actions;

export default notificationSlice.reducer; 