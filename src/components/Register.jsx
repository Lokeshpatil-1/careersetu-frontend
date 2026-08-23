import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

import "./../styles/Register.css";

function Register() {

    const navigate = useNavigate();

    const [accountType, setAccountType] = useState("student");

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const [formData, setFormData] = useState({

        /* STUDENT */

        fullName: "",
        mobile: "",
        email: "",
        qualification: "",
        city: "",

        /* COMPANY */

        companyName: "",
        companyEmail: "",
        companyMobile: "",
        industry: "",
        companySize: "",
        companyCity: "",

        /* PASSWORD */

        password: "",
        confirmPassword: ""
    });

    const [agreeTerms, setAgreeTerms] = useState(false);


    /* =========================================
       HANDLE INPUT CHANGE
    ========================================= */

    const handleChange = (e) => {

        const { name, value } = e.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value
        }));

    };


    /* =========================================
       HANDLE REGISTER
    ========================================= */

    const handleRegister = async (e) => {

        e.preventDefault();

        setError("");
        setSuccess("");


        /* TERMS CHECK */

        if (!agreeTerms) {

            setError(
                "Please agree to Terms & Conditions and Privacy Policy."
            );

            return;
        }


        /* PASSWORD CHECK */

        if (!formData.password) {

            setError("Please enter your password.");

            return;
        }


        if (!formData.confirmPassword) {

            setError("Please confirm your password.");

            return;
        }


        if (
            formData.password !==
            formData.confirmPassword
        ) {

            setError(
                "Password and Confirm Password do not match."
            );

            return;
        }


        /* STUDENT VALIDATION */

        if (accountType === "student") {

            if (!formData.fullName.trim()) {

                setError("Please enter your full name.");

                return;
            }


            if (!formData.mobile.trim()) {

                setError("Please enter your mobile number.");

                return;
            }


            if (!formData.email.trim()) {

                setError("Please enter your email address.");

                return;
            }

        }


        /* COMPANY VALIDATION */

        if (accountType === "company") {

            if (!formData.companyName.trim()) {

                setError("Please enter company name.");

                return;
            }


            if (!formData.companyEmail.trim()) {

                setError("Please enter company email.");

                return;
            }


            if (!formData.companyMobile.trim()) {

                setError("Please enter company mobile number.");

                return;
            }

        }


        setLoading(true);


        try {

            /*
             * ROLE IDs FROM DATABASE
             *
             * ADMIN   = 1
             * STUDENT = 2
             * COMPANY = 3
             */

            const roleId =
                accountType === "student"
                    ? 2
                    : 3;


            /*
             * BACKEND REGISTER REQUEST
             *
             * RegisterRequest accepts:
             * roleId
             * fullName
             * email
             * mobile
             * password
             */

            const requestData = {

                roleId: roleId,

                fullName:
                    accountType === "student"
                        ? formData.fullName.trim()
                        : formData.companyName.trim(),

                email:
                    accountType === "student"
                        ? formData.email.trim()
                        : formData.companyEmail.trim(),

                mobile:
                    accountType === "student"
                        ? formData.mobile.trim()
                        : formData.companyMobile.trim(),

                password: formData.password
            };


            console.log(
                "Register Request:",
                {
                    ...requestData,
                    password: "********"
                }
            );


            /* =====================================
               API CALL
            ===================================== */

            const response = await axios.post(
                "http://localhost:8085/register",
                requestData
            );


            console.log(
                "Register API Response:",
                response.data
            );


            /* =====================================
               SUCCESS
            ===================================== */

            setSuccess(
                accountType === "student"
                    ? "Student account created successfully!"
                    : "Company account created successfully!"
            );


            /*
             * CLEAR PASSWORD
             */

            setFormData((previous) => ({
                ...previous,
                password: "",
                confirmPassword: ""
            }));


            /*
             * GO TO LOGIN
             */

            setTimeout(() => {

                navigate("/login");

            }, 1500);


        } catch (error) {

            console.error(
                "Register API Error:",
                error
            );


            /*
             * BACKEND ERROR HANDLING
             */

            let errorMessage =
                "Registration failed. Please try again.";


            if (error.response?.data) {

                if (
                    typeof error.response.data ===
                    "string"
                ) {

                    errorMessage =
                        error.response.data;

                } else if (
                    error.response.data.message
                ) {

                    errorMessage =
                        error.response.data.message;

                } else if (
                    error.response.data.error
                ) {

                    errorMessage =
                        error.response.data.error;

                }

            }


            setError(errorMessage);

        } finally {

            setLoading(false);
        }

    };


    /* =========================================
       RETURN
    ========================================= */

    return (

        <div className="register-page">

            {/* Background Glow */}

            <div className="register-glow register-glow-one"></div>

            <div className="register-glow register-glow-two"></div>


            <div className="register-container">


                {/* =================================
                    LEFT SIDE
                ================================= */}

                <div className="register-intro">


                    <div className="register-brand">

                        <div className="register-logo">
                            C
                        </div>

                        <div className="register-brand-text">

                            <strong>
                                CareerSetu
                            </strong>

                            <small>
                                INDIA
                            </small>

                        </div>

                    </div>


                    <span className="register-badge">
                        🚀 Start Your Journey
                    </span>


                    <h1>

                        Build your
                        <br />

                        <span>
                            future
                        </span>

                        with us.

                    </h1>


                    <p>

                        Join CareerSetu and discover jobs,
                        government opportunities, scholarships
                        and internships designed for your career growth.

                    </p>


                    <div className="register-stats">

                        <div>

                            <strong>
                                10K+
                            </strong>

                            <span>
                                Opportunities
                            </span>

                        </div>


                        <div>

                            <strong>
                                500+
                            </strong>

                            <span>
                                Companies
                            </span>

                        </div>


                        <div>

                            <strong>
                                25K+
                            </strong>

                            <span>
                                Students
                            </span>

                        </div>

                    </div>

                </div>


                {/* =================================
                    RIGHT FORM
                ================================= */}

                <div className="register-card">


                    <div className="register-card-header">

                        <h2>
                            Create Account
                        </h2>

                        <p>
                            Choose your account type to get started.
                        </p>

                    </div>


                    {/* =================================
                        ACCOUNT TYPE
                    ================================= */}

                    <div className="account-types">


                        {/* STUDENT */}

                        <button

                            type="button"

                            className={
                                accountType === "student"
                                    ? "account-type active"
                                    : "account-type"
                            }

                            onClick={() => {

                                setAccountType("student");

                                setError("");
                                setSuccess("");

                            }}

                        >

                            <span className="account-icon">
                                👨‍🎓
                            </span>


                            <div>

                                <strong>
                                    Student
                                </strong>

                                <small>
                                    Find opportunities
                                </small>

                            </div>


                            {accountType === "student" && (

                                <span className="selected">
                                    ✓
                                </span>

                            )}

                        </button>


                        {/* COMPANY */}

                        <button

                            type="button"

                            className={
                                accountType === "company"
                                    ? "account-type active"
                                    : "account-type"
                            }

                            onClick={() => {

                                setAccountType("company");

                                setError("");
                                setSuccess("");

                            }}

                        >

                            <span className="account-icon">
                                🏢
                            </span>


                            <div>

                                <strong>
                                    Company
                                </strong>

                                <small>
                                    Hire great talent
                                </small>

                            </div>


                            {accountType === "company" && (

                                <span className="selected">
                                    ✓
                                </span>

                            )}

                        </button>

                    </div>


                    {/* =================================
                        FORM
                    ================================= */}

                    <form
                        className="register-form"
                        onSubmit={handleRegister}
                    >


                        {/* =================================
                            STUDENT FORM
                        ================================= */}

                        {accountType === "student" && (

                            <>


                                {/* FULL NAME + MOBILE */}

                                <div className="form-row">


                                    <div className="register-field">

                                        <label>
                                            Full Name
                                        </label>

                                        <input
                                            type="text"
                                            name="fullName"
                                            placeholder="Enter full name"
                                            value={formData.fullName}
                                            onChange={handleChange}
                                        />

                                    </div>


                                    <div className="register-field">

                                        <label>
                                            Mobile Number
                                        </label>

                                        <input
                                            type="tel"
                                            name="mobile"
                                            placeholder="Enter mobile number"
                                            value={formData.mobile}
                                            onChange={handleChange}
                                        />

                                    </div>

                                </div>


                                {/* EMAIL */}

                                <div className="register-field">

                                    <label>
                                        Email Address
                                    </label>

                                    <input
                                        type="email"
                                        name="email"
                                        placeholder="Enter email address"
                                        value={formData.email}
                                        onChange={handleChange}
                                    />

                                </div>


                                {/* QUALIFICATION + CITY */}

                                <div className="form-row">


                                    <div className="register-field">

                                        <label>
                                            Qualification
                                        </label>

                                        <select
                                            name="qualification"
                                            value={
                                                formData.qualification
                                            }
                                            onChange={handleChange}
                                        >

                                            <option value="">
                                                Select qualification
                                            </option>

                                            <option value="10th">
                                                10th
                                            </option>

                                            <option value="12th">
                                                12th
                                            </option>

                                            <option value="Diploma">
                                                Diploma
                                            </option>

                                            <option value="B.E / B.Tech">
                                                B.E / B.Tech
                                            </option>

                                            <option value="BCA">
                                                BCA
                                            </option>

                                            <option value="MCA">
                                                MCA
                                            </option>

                                            <option value="M.E / M.Tech">
                                                M.E / M.Tech
                                            </option>

                                            <option value="Other">
                                                Other
                                            </option>

                                        </select>

                                    </div>


                                    <div className="register-field">

                                        <label>
                                            City
                                        </label>

                                        <input
                                            type="text"
                                            name="city"
                                            placeholder="Enter city"
                                            value={formData.city}
                                            onChange={handleChange}
                                        />

                                    </div>

                                </div>

                            </>

                        )}


                        {/* =================================
                            COMPANY FORM
                        ================================= */}

                        {accountType === "company" && (

                            <>


                                {/* COMPANY NAME */}

                                <div className="register-field">

                                    <label>
                                        Company Name
                                    </label>

                                    <input
                                        type="text"
                                        name="companyName"
                                        placeholder="Enter company name"
                                        value={formData.companyName}
                                        onChange={handleChange}
                                    />

                                </div>


                                {/* EMAIL + MOBILE */}

                                <div className="form-row">


                                    <div className="register-field">

                                        <label>
                                            Email Address
                                        </label>

                                        <input
                                            type="email"
                                            name="companyEmail"
                                            placeholder="Company email"
                                            value={
                                                formData.companyEmail
                                            }
                                            onChange={handleChange}
                                        />

                                    </div>


                                    <div className="register-field">

                                        <label>
                                            Mobile Number
                                        </label>

                                        <input
                                            type="tel"
                                            name="companyMobile"
                                            placeholder="Company mobile"
                                            value={
                                                formData.companyMobile
                                            }
                                            onChange={handleChange}
                                        />

                                    </div>

                                </div>


                                {/* INDUSTRY + SIZE */}

                                <div className="form-row">


                                    <div className="register-field">

                                        <label>
                                            Industry
                                        </label>

                                        <select
                                            name="industry"
                                            value={
                                                formData.industry
                                            }
                                            onChange={handleChange}
                                        >

                                            <option value="">
                                                Select industry
                                            </option>

                                            <option value="IT & Software">
                                                IT & Software
                                            </option>

                                            <option value="Finance">
                                                Finance
                                            </option>

                                            <option value="Healthcare">
                                                Healthcare
                                            </option>

                                            <option value="Education">
                                                Education
                                            </option>

                                            <option value="Manufacturing">
                                                Manufacturing
                                            </option>

                                            <option value="E-Commerce">
                                                E-Commerce
                                            </option>

                                            <option value="Other">
                                                Other
                                            </option>

                                        </select>

                                    </div>


                                    <div className="register-field">

                                        <label>
                                            Company Size
                                        </label>

                                        <select
                                            name="companySize"
                                            value={
                                                formData.companySize
                                            }
                                            onChange={handleChange}
                                        >

                                            <option value="">
                                                Select size
                                            </option>

                                            <option value="1-10 Employees">
                                                1-10 Employees
                                            </option>

                                            <option value="11-50 Employees">
                                                11-50 Employees
                                            </option>

                                            <option value="51-200 Employees">
                                                51-200 Employees
                                            </option>

                                            <option value="201-500 Employees">
                                                201-500 Employees
                                            </option>

                                            <option value="500+ Employees">
                                                500+ Employees
                                            </option>

                                        </select>

                                    </div>

                                </div>


                                {/* CITY */}

                                <div className="register-field">

                                    <label>
                                        City
                                    </label>

                                    <input
                                        type="text"
                                        name="companyCity"
                                        placeholder="Enter company city"
                                        value={
                                            formData.companyCity
                                        }
                                        onChange={handleChange}
                                    />

                                </div>

                            </>

                        )}


                        {/* =================================
                            PASSWORD
                        ================================= */}

                        <div className="form-row">


                            {/* PASSWORD */}

                            <div className="register-field">

                                <label>
                                    Password
                                </label>

                                <div className="register-password">

                                    <input
                                        type={
                                            showPassword
                                                ? "text"
                                                : "password"
                                        }
                                        name="password"
                                        placeholder="Create password"
                                        value={
                                            formData.password
                                        }
                                        onChange={handleChange}
                                    />


                                    <button
                                        type="button"
                                        onClick={() =>
                                            setShowPassword(
                                                !showPassword
                                            )
                                        }
                                    >

                                        {showPassword
                                            ? "◉"
                                            : "○"}

                                    </button>

                                </div>

                            </div>


                            {/* CONFIRM PASSWORD */}

                            <div className="register-field">

                                <label>
                                    Confirm Password
                                </label>

                                <div className="register-password">

                                    <input
                                        type={
                                            showConfirmPassword
                                                ? "text"
                                                : "password"
                                        }
                                        name="confirmPassword"
                                        placeholder="Confirm password"
                                        value={
                                            formData.confirmPassword
                                        }
                                        onChange={handleChange}
                                    />


                                    <button
                                        type="button"
                                        onClick={() =>
                                            setShowConfirmPassword(
                                                !showConfirmPassword
                                            )
                                        }
                                    >

                                        {showConfirmPassword
                                            ? "◉"
                                            : "○"}

                                    </button>

                                </div>

                            </div>

                        </div>


                        {/* =================================
                            ERROR
                        ================================= */}

                        {error && (

                            <div
                                className="register-error"
                                style={{
                                    marginTop: "12px",
                                    padding: "10px 12px",
                                    borderRadius: "8px",
                                    background:
                                        "rgba(239, 68, 68, 0.10)",
                                    border:
                                        "1px solid rgba(239, 68, 68, 0.25)",
                                    color: "#fca5a5",
                                    fontSize: "12px"
                                }}
                            >
                                ❌ {error}
                            </div>

                        )}


                        {/* =================================
                            SUCCESS
                        ================================= */}

                        {success && (

                            <div
                                className="register-success"
                                style={{
                                    marginTop: "12px",
                                    padding: "10px 12px",
                                    borderRadius: "8px",
                                    background:
                                        "rgba(34, 197, 94, 0.10)",
                                    border:
                                        "1px solid rgba(34, 197, 94, 0.25)",
                                    color: "#86efac",
                                    fontSize: "12px"
                                }}
                            >
                                ✅ {success}
                            </div>

                        )}


                        {/* =================================
                            TERMS
                        ================================= */}

                        <label className="terms-check">

                            <input
                                type="checkbox"
                                checked={agreeTerms}
                                onChange={(e) =>
                                    setAgreeTerms(
                                        e.target.checked
                                    )
                                }
                            />

                            <span>

                                I agree to the

                                <a href="#terms">
                                    Terms & Conditions
                                </a>

                                and

                                <a href="#privacy">
                                    Privacy Policy
                                </a>

                            </span>

                        </label>


                        {/* =================================
                            REGISTER BUTTON
                        ================================= */}

                        <button
                            type="submit"
                            className="create-account-btn"
                            disabled={loading}
                        >

                            {loading
                                ? "Creating Account..."
                                : `Create ${
                                    accountType === "student"
                                        ? "Student"
                                        : "Company"
                                } Account →`
                            }

                        </button>


                        {/* =================================
                            LOGIN
                        ================================= */}

                        <div className="already-account">

                            Already have an account?

                            <Link to="/login">
                                Login
                            </Link>

                        </div>


                    </form>

                </div>

            </div>

        </div>
    );
}

export default Register;