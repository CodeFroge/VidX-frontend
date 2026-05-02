import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import {
  checkSubscription,
  subscribeToChannel,
  unsubscribeFromChannel,
} from "../../services/subscriptionService";

import { toast } from "react-toastify";

const SubscriberButton = ({ channelId }) => {
  const { user } = useSelector((state) => state.auth);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchSubscriptionStatus = async () => {
      if (!user || !channelId || user._id === channelId) return;
      try {
        const res = await checkSubscription(channelId);
        setIsSubscribed(res.subscribed);
      } catch (error) {
        console.error("Failed to check subscription", error);
      }
    };

    fetchSubscriptionStatus();
  }, [channelId, user]);

  const handleSubscribe = async () => {
    if (!user) return toast.error("Please login to subscribe");

    try {
      setLoading(true);
      if (isSubscribed) {
        await unsubscribeFromChannel(channelId);
        toast.info("Unsubscribed");
      } else {
        await subscribeToChannel(channelId);
        toast.success("Subscribed");
      }
      setIsSubscribed(!isSubscribed);
    } catch (error) {
      toast.error("Subscription failed");
    } finally {
      setLoading(false);
    }
  };

  if (!user || user._id === channelId) return null;

  return (
    <button
      className={`subscribe-button ${isSubscribed ? "subscribed" : ""}`}
      onClick={handleSubscribe}
      disabled={loading}
    >
      {isSubscribed ? "Subscribed" : "Subscribe"}
    </button>
  );
};

export default SubscriberButton;
