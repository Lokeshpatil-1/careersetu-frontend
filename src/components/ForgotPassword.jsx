import { useState } from "react";
import { Link } from "react-router-dom";

import "./../styles/ForgotPassword.css";

function ForgotPassword() {

    const [step, setStep] = useState(1);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    return (
        <div className="forgot-page">

            <div className="forgot-glow forgot-glow-one"></div>
            <div className="forgot-glow forgot-glow-two"></div>

            <div className="forgot-container">

                {/* LEFT SIDE */}

                <div className="forgot-intro">

                    <div className="forgot-brand">

                        <div className="forgot-logo">
                            C
                        </div>

                        <div className="forgot-brand-text">
                            <strong>CareerSetu</strong>
                            <small>INDIA</small>
                        </div>

                    </div>

                    <span className="forgot-badge">
                        🔐 Account Security
                    </span>

                    <h1>
                        Get back
                        <br />
                        to your
                        <br />
                        <span>career journey.</span>
                    </h1>

                    <p>
                        Don't worry if you forgot your password.
                        We'll help you securely recover your account
                        in just a few simple steps.
                    </p>

                    <div className="security-points">

                        <div>
                            <span>✓</span>
                            <p>Secure account recovery</p>
                        </div>

                        <div>
                            <span>✓</span>
                            <p>Protected verification process</p>
                        </div>

                        <div>
                            <span>✓</span>
                            <p>Your account stays private</p>
                        </div>

                    </div>

                </div>


                {/* RIGHT CARD */}

                <div className="forgot-card">

                    {/* STEP INDICATOR */}

                    <div className="steps">

                        <div className={step >= 1 ? "step active" : "step"}>
                            <span>1</span>
                            <small>Verify</small>
                        </div>

                        <div className={step >= 2 ? "step-line active" : "step-line"}></div>

                        <div className={step >= 2 ? "step active" : "step"}>
                            <span>2</span>
                            <small>OTP</small>
                        </div>

                        <div className={step >= 3 ? "step-line active" : "step-line"}></div>

                        <div className={step >= 3 ? "step active" : "step"}>
                            <span>3</span>
                            <small>Reset</small>
                        </div>

                    </div>


                    {/* STEP 1 */}

                    {step === 1 && (

                        <div className="forgot-content">

                            <div className="forgot-icon">
                                ✉
                            </div>

                            <h2>
                                Forgot your password?
                            </h2>

                            <p>
                                Enter the email address linked to your
                                CareerSetu account and we'll send you
                                a verification code.
                            </p>


                            <div className="forgot-field">

                                <label>
                                    Email Address
                                </label>

                                <div className="forgot-input">

                                    <span>✉</span>

                                    <input
                                        type="email"
                                        placeholder="Enter your email"
                                    />

                                </div>

                            </div>


                            <button
                                className="forgot-btn"
                                onClick={() => setStep(2)}
                            >
                                Send Verification Code →
                            </button>

                        </div>

                    )}


                    {/* STEP 2 */}

                    {step === 2 && (

                        <div className="forgot-content">

                            <div className="forgot-icon">
                                🔑
                            </div>

                            <h2>
                                Verify your account
                            </h2>

                            <p>
                                Enter the 6-digit verification code
                                sent to your registered email address.
                            </p>


                            <div className="otp-inputs">

                                <input maxLength="1" />
                                <input maxLength="1" />
                                <input maxLength="1" />
                                <input maxLength="1" />
                                <input maxLength="1" />
                                <input maxLength="1" />

                            </div>


                            <div className="resend-code">

                                Didn't receive the code?

                                <button type="button">
                                    Resend Code
                                </button>

                            </div>


                            <button
                                className="forgot-btn"
                                onClick={() => setStep(3)}
                            >
                                Verify & Continue →
                            </button>


                            <button
                                className="back-step"
                                onClick={() => setStep(1)}
                            >
                                ← Change Email
                            </button>

                        </div>

                    )}


                    {/* STEP 3 */}

                    {step === 3 && (

                        <div className="forgot-content">

                            <div className="forgot-icon">
                                🔒
                            </div>

                            <h2>
                                Create new password
                            </h2>

                            <p>
                                Your new password should be strong
                                and different from your previous password.
                            </p>


                            <div className="forgot-field">

                                <label>
                                    New Password
                                </label>

                                <div className="forgot-input">

                                    <span>🔒</span>

                                    <input
                                        type={
                                            showPassword
                                                ? "text"
                                                : "password"
                                        }
                                        placeholder="Enter new password"
                                    />

                                    <button
                                        type="button"
                                        onClick={() =>
                                            setShowPassword(
                                                !showPassword
                                            )
                                        }
                                    >
                                        {showPassword ? "◉" : "○"}
                                    </button>

                                </div>

                            </div>


                            <div className="forgot-field">

                                <label>
                                    Confirm Password
                                </label>

                                <div className="forgot-input">

                                    <span>🔒</span>

                                    <input
                                        type={
                                            showConfirmPassword
                                                ? "text"
                                                : "password"
                                        }
                                        placeholder="Confirm new password"
                                    />

                                    <button
                                        type="button"
                                        onClick={() =>
                                            setShowConfirmPassword(
                                                !showConfirmPassword
                                            )
                                        }
                                    >
                                        {showConfirmPassword ? "◉" : "○"}
                                    </button>

                                </div>

                            </div>


                            <button
                                className="forgot-btn"
                                onClick={() => setStep(1)}
                            >
                                Reset Password →
                            </button>

                        </div>

                    )}


                    {/* FOOTER */}

                    <div className="forgot-footer">

                        Remember your password?

                        <Link to="/login">
                            Back to Login
                        </Link>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default ForgotPassword;