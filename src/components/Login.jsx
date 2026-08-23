import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import "./../styles/Login.css";

function Login() {

    const [showPassword, setShowPassword] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();


    const handleLogin = async (e) => {

        e.preventDefault();

        try {

            const response = await axios.post(
                "http://localhost:8085/login",
                {
                    email: email,
                    password: password
                }
            );


            console.log(
                "Login API Response:",
                response.data
            );


            /* =========================================
               SAVE LOGIN DATA
            ========================================= */

            localStorage.setItem(
                "userId",
                response.data.userId
            );

            localStorage.setItem(
                "token",
                response.data.token
            );

            localStorage.setItem(
                "role",
                response.data.role
            );


            /* =========================================
               SAVE USER DETAILS
            ========================================= */

            localStorage.setItem(
                "fullName",
                response.data.fullName
            );

            localStorage.setItem(
                "email",
                response.data.email
            );


            /* =========================================
               ROLE BASED REDIRECT
            ========================================= */

            if (response.data.role === "ADMIN") {

                navigate("/admin-dashboard");

            } else if (response.data.role === "COMPANY") {

                navigate("/company-dashboard");

            } else if (response.data.role === "STUDENT") {

                navigate("/student-dashboard");

            } else {

                console.error(
                    "Unknown user role:",
                    response.data.role
                );

                navigate("/");

            }


        } catch (error) {

            console.error(
                "Login API Error:",
                error
            );

            alert(
                error.response?.data?.message ||
                "Invalid Email or Password"
            );
        }
    };


    return (

        <div className="login-page">

            <div className="login-glow login-glow-one"></div>

            <div className="login-glow login-glow-two"></div>


            <div className="login-container">


                {/* =========================================
                    LEFT SIDE
                ========================================= */}

                <div className="login-intro">

                    <div className="login-brand">

                        <div className="login-logo">
                            C
                        </div>

                        <div>

                            <strong>
                                CareerSetu
                            </strong>

                            <small>
                                INDIA
                            </small>

                        </div>

                    </div>


                    <div className="login-intro-content">

                        <span className="login-badge">
                            ✨ Welcome Back
                        </span>

                        <h1>

                            Your career
                            <br />

                            journey starts
                            <br />

                            <span>
                                here.
                            </span>

                        </h1>

                        <p>

                            Login to explore opportunities,
                            track your applications and take
                            the next step toward your dream career.

                        </p>


                        <div className="login-benefits">

                            <div>

                                <span>
                                    ✓
                                </span>

                                <p>
                                    Discover verified opportunities
                                </p>

                            </div>


                            <div>

                                <span>
                                    ✓
                                </span>

                                <p>
                                    Track your applications
                                </p>

                            </div>


                            <div>

                                <span>
                                    ✓
                                </span>

                                <p>
                                    Build your professional profile
                                </p>

                            </div>

                        </div>

                    </div>

                </div>


                {/* =========================================
                    RIGHT SIDE
                ========================================= */}

                <div className="login-card">

                    <div className="login-card-header">

                        <h2>
                            Welcome back 👋
                        </h2>

                        <p>
                            Login to your CareerSetu account
                        </p>

                    </div>


                    <form
                        className="login-form"
                        onSubmit={handleLogin}
                    >


                        {/* EMAIL */}

                        <div className="form-group">

                            <label>
                                Email Address
                            </label>

                            <div className="input-wrapper">

                                <span>
                                    ✉
                                </span>

                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    value={email}
                                    onChange={(e) =>
                                        setEmail(e.target.value)
                                    }
                                    required
                                />

                            </div>

                        </div>


                        {/* PASSWORD */}

                        <div className="form-group">

                            <div className="password-label">

                                <label>
                                    Password
                                </label>

                                <Link to="/forgot-password">
                                    Forgot password?
                                </Link>

                            </div>


                            <div className="input-wrapper">

                                <span>
                                    🔒
                                </span>

                                <input
                                    type={
                                        showPassword
                                            ? "text"
                                            : "password"
                                    }
                                    placeholder="Enter your password"
                                    value={password}
                                    onChange={(e) =>
                                        setPassword(e.target.value)
                                    }
                                    required
                                />


                                <button
                                    type="button"
                                    className="password-toggle"
                                    onClick={() =>
                                        setShowPassword(
                                            !showPassword
                                        )
                                    }
                                >

                                    {
                                        showPassword
                                            ? "◉"
                                            : "○"
                                    }

                                </button>

                            </div>

                        </div>


                        {/* REMEMBER */}

                        <div className="remember-row">

                            <label>

                                <input
                                    type="checkbox"
                                />

                                <span>
                                    Remember me
                                </span>

                            </label>

                        </div>


                        {/* LOGIN */}

                        <button
                            type="submit"
                            className="login-submit"
                        >
                            Login to CareerSetu →
                        </button>


                        {/* DIVIDER */}

                        <div className="login-divider">

                            <span></span>

                            <p>
                                OR
                            </p>

                            <span></span>

                        </div>


                        {/* GOOGLE */}

                        <button
                            type="button"
                            className="google-login"
                        >

                            <strong>
                                G
                            </strong>

                            Continue with Google

                        </button>


                        {/* REGISTER */}

                        <div className="register-text">

                            Don't have an account?

                            <Link to="/register">
                                Create Account
                            </Link>

                        </div>


                    </form>

                </div>

            </div>

        </div>
    );
}

export default Login;