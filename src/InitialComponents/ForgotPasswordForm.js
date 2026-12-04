
import { useState } from "react";
import { API_URL } from "../APIURLs/Urls";

const ForgotPasswordForm = ({ onBackToLogin }) => {
    const [email, setEmail] = useState("");
    const [mobile, setMobile] = useState("");
    const [isEmail, setIsEmail] = useState(true);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleResetPassword = async () => {
        setError("");
        setMessage("");

        if (isEmail && !email.trim()) {
            setError("Please enter your email.");
            return;
        }

        if (!isEmail && !mobile.trim()) {
            setError("Please enter your mobile number.");
            return;
        }

        if (isEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
            setError("Please enter a valid email address.");
            return;
        }

        if (!isEmail && !/^\d{10}$/.test(mobile.trim())) {
            setError("Please enter a valid 10-digit mobile number.");
            return;
        }

        setLoading(true);

        try {
            const response = await fetch(`${API_URL}/reset-password`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    [isEmail ? "email" : "mobile"]:
                        isEmail ? email.trim() : mobile.trim(),
                }),
            });

            if (response.ok) {
                setMessage(
                    "If your account exists, password reset instructions will be sent."
                );
            } else {
                setError("Failed to send password reset instructions. Please try again.");
            }
        } catch (err) {
            setError("An error occurred. Please try again later.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="lp-forgot-wrapper">
            <div className="lp-forgot-header">
                <div className="lp-forgot-icon">
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <rect x="3" y="11" width="18" height="10" rx="2" />
                        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                        <path d="M12 15v2" />
                    </svg>
                </div>

                <h2 className="lp-title">Reset Password</h2>

                <p className="lp-subtitle">
                    Choose your registered email or mobile number to reset your password.
                </p>
            </div>

            <div className="lp-form">
                <div className="lp-forgot-method">
                    <label htmlFor="contactMethod" className="lp-forgot-label">
                        Contact Method
                    </label>

                    <select
                        id="contactMethod"
                        className="lp-field-input lp-forgot-select"
                        value={isEmail ? "email" : "mobile"}
                        onChange={(e) => {
                            setIsEmail(e.target.value === "email");
                            setError("");
                            setMessage("");
                        }}
                    >
                        <option value="email">Email Address</option>
                        <option value="mobile">Mobile Number</option>
                    </select>
                </div>

                <div className="lp-field">
                    <span className="lp-field-icon">
                        {isEmail ? (
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                <rect x="3" y="5" width="18" height="14" rx="2" />
                                <path d="m3 7 9 6 9-6" />
                            </svg>
                        ) : (
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M5 3h4l2 5-3 2a16 16 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2Z" />
                            </svg>
                        )}
                    </span>

                    <input
                        className="lp-field-input"
                        type={isEmail ? "email" : "tel"}
                        id={isEmail ? "forgotEmail" : "forgotMobile"}
                        placeholder=" "
                        value={isEmail ? email : mobile}
                        onChange={(e) =>
                            isEmail
                                ? setEmail(e.target.value)
                                : setMobile(e.target.value)
                        }
                        autoComplete={isEmail ? "email" : "tel"}
                    />

                    <label
                        className="lp-field-label"
                        htmlFor={isEmail ? "forgotEmail" : "forgotMobile"}
                    >
                        {isEmail ? "Email Address" : "Mobile Number"}
                    </label>
                </div>

                {error && (
                    <p className="lp-forgot-message lp-forgot-error" role="alert">
                        {error}
                    </p>
                )}

                {message && (
                    <p className="lp-forgot-message lp-forgot-success" role="status">
                        {message}
                    </p>
                )}

                <button
                    type="button"
                    className="lp-submit lp-forgot-submit"
                    onClick={handleResetPassword}
                    disabled={loading}
                >
                    <span>
                        {loading ? "Sending..." : "Reset Password"}
                    </span>

                    {!loading && (
                        <svg className="lp-submit-arrow" viewBox="0 0 24 24"
                            fill="none" stroke="currentColor" strokeWidth="2"
                            strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                    )}
                </button>

                <button
                    type="button"
                    className="lp-forgot-back"
                    onClick={onBackToLogin}
                >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                        strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="m15 18-6-6 6-6" />
                        <path d="M9 12h12" />
                    </svg>
                    Back to Login
                </button>
            </div>
        </div>
    );
};

export default ForgotPasswordForm;
