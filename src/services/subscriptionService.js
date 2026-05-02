// src/services/subscriptionService.js

import axios from "axios";

// Get subscription status
export const checkSubscription = async (channelId) => {
  const { data } = await axios.get(`/api/subscription/status/${channelId}`);
  return data;
};

// Subscribe to a channel
export const subscribeToChannel = async (channelId) => {
  const { data } = await axios.post(`/api/subscription/${channelId}`);
  return data;
};

// Unsubscribe from a channel
export const unsubscribeFromChannel = async (channelId) => {
  const { data } = await axios.delete(`/api/subscription/${channelId}`);
  return data;
};

// Get user's subscriptions
export const getMySubscriptions = async () => {
  const { data } = await axios.get(`/api/subscription/`);
  return data;
};
