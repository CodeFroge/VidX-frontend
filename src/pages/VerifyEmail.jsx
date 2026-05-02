// src/pages/VerifyEmail.jsx
import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { authService } from "../services/authService";
import "../styles/pages/verify-email.css";

const VerifyEmail = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const email = location.state?.email;

    const [otp, setOtp] = useState(["", "", "", "", "", ""]);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [resendLoading, setResendLoading] = useState(false);
    const [timer, setTimer] = useState(600); // 10 minutes
    const [canResend, setCanResend] = useState(false);

    // Redirect if no email provided
    useEffect(() => {
        if (!email) {
            navigate("/register");
        }
    }, [email, navigate]);

    // Countdown timer
    useEffect(() => {
        if (timer > 0) {
            const interval = setTimeout(() => setTimer(timer - 1), 1000);
            return () => clearTimeout(interval);
        } else {
            setCanResend(true);
        }
    }, [timer]);

    const handleOtpChange = (index, value) => {
        if (!/^\d*$/.test(value)) return; // Only numbers
        const newOtp = [...otp];
        newOtp[index] = value.slice(-1); // Take only last digit
        setOtp(newOtp);

        // Auto-focus next input
        if (value && index < 5) {
            document.getElementById(`otp-${index + 1}`)?.focus();
        }
    };

    const handleBackspace = (index, e) => {
        if (e.key === "Backspace" && !otp[index] && index > 0) {
            document.getElementById(`otp-${index - 1}`)?.focus();
        }
    };

    const handleVerify = async (e) => {
        e.preventDefault();
        const otpCode = otp.join("");

        if (otpCode.length !== 6) {
            setError("Please enter all 6 digits");
            return;
        }

        setLoading(true);
        setError("");

        try {
            const response = await authService.verifyOTP(email, otpCode);
            // Redirect to login or dashboard
            navigate("/login", { state: { verified: true } });
        } catch (err) {
            setError(err.response?.data?.message || "Verification failed");
        } finally {
            setLoading(false);
        }
    };

    const handleResend = async () => {
        setResendLoading(true);
        setError("");

        try {
            await authService.resendOTP(email);
            setTimer(600); // Reset timer
            setCanResend(false);
            setOtp(["", "", "", "", "", ""]); // Clear OTP inputs
        } catch (err) {
            setError(err.response?.data?.message || "Failed to resend OTP");
        } finally {
            setResendLoading(false);
        }
    };

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, "0")}`;
    };

    return (
        <div className="verify-email-wrapper">
            <div className="verify-email-card">
                <div className="verify-header">
                    <h1>Verify Your Email</h1>
                    <p>We've sent a 6-digit OTP to</p>
                    <p className="email-display">{email}</p>
                </div>

                {error && <div className="error-box">{error}</div>}

                <form onSubmit={handleVerify}>
                    <div className="otp-inputs">
                        {otp.map((digit, index) => (
                            <input
                                key={index}
                                id={`otp-${index}`}
                                type="text"
                                maxLength="1"
                                value={digit}
                                onChange={(e) => handleOtpChange(index, e.target.value)}
                                onKeyDown={(e) => handleBackspace(index, e)}
                                placeholder="0"
                                className="otp-input"
                                disabled={loading}
                            />
                        ))}
                    </div>

                    <button
                        type="submit"
                        className="verify-btn"
                        disabled={loading || otp.some((d) => !d)}
                    >
                        {loading ? "Verifying..." : "Verify OTP"}
                    </button>
                </form>

                <div className="timer-section">
                    {!canResend ? (
                        <p className="timer">OTP expires in: <strong>{formatTime(timer)}</strong></p>
                    ) : (
                        <p className="expired">OTP has expired</p>
                    )}
                </div>

                <div className="resend-section">
                    <p>Didn't receive the OTP?</p>
                    <button
                        onClick={handleResend}
                        disabled={!canResend || resendLoading}
                        className="resend-btn"
                    >
                        {resendLoading ? "Sending..." : "Resend OTP"}
                    </button>
                </div>

                <button
                    onClick={() => navigate("/register")}
                    className="back-btn"
                >
                    ← Back to Registration
                </button>
            </div>
        </div>
    );
};

export default VerifyEmail;
