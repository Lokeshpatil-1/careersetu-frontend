import { Link, useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";

import "./../styles/ApplicationForm.css";

function ApplicationForm() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [submitted, setSubmitted] = useState(false);

    const [formData, setFormData] = useState({
        fullName: "Lokesh Patil",
        email: "lokesh@example.com",
        phone: "",
        qualification: "",
        experience: "",
        skills: "",
        location: "",
        coverLetter: ""
    });


    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

    };


    const handleSubmit = async (e) => {

        e.preventDefault();

        const userId = localStorage.getItem("userId");

        try {

            const response = await axios.post(
                `http://localhost:8085/applications/${id}/${userId}`
            );

            console.log(
                "Application API Response:",
                response.data
            );

            if (response.data.success) {

                setSubmitted(true);

            } else {

                alert(response.data.message);

            }

        } catch (error) {

            console.error(
                "Application API Error:",
                error
            );

            alert("Unable to submit application.");

        }

    };


    if (submitted) {

        return (

            <div className="application-success-page">

                <div className="application-success-card">

                    <div className="success-icon">
                        ✓
                    </div>

                    <span>
                        APPLICATION SUBMITTED
                    </span>

                    <h1>
                        Application Submitted Successfully!
                    </h1>

                    <p>
                        Your application has been submitted.
                        You can track its status from
                        My Applications.
                    </p>


                    <div className="success-job-info">

                        <div className="success-company-logo">
                            T
                        </div>

                        <div>

                            <strong>
                                Java Full Stack Developer
                            </strong>

                            <small>
                                TechNova Solutions
                            </small>

                        </div>

                    </div>


                    <div className="success-actions">

                        <Link
                            to="/applications"
                            className="success-primary-btn"
                        >
                            View My Applications →
                        </Link>

                        <Link
                            to="/jobs"
                            className="success-secondary-btn"
                        >
                            Browse More Jobs
                        </Link>

                    </div>

                </div>

            </div>

        );

    }


    return (

        <div className="application-page">


            {/* =================================
                SIDEBAR
            ================================= */}

            <aside className="application-sidebar">


                <div className="application-logo">

                    <div className="application-logo-icon">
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


                <nav className="application-nav">

                    <p>
                        MAIN MENU
                    </p>


                    <Link
                        to="/student-dashboard"
                        className="application-nav-link"
                    >
                        <span>⌂</span>
                        Dashboard
                    </Link>


                    <Link
                        to="/jobs"
                        className="application-nav-link active"
                    >
                        <span>💼</span>
                        Find Jobs
                    </Link>


                    <Link
                        to="/applications"
                        className="application-nav-link"
                    >
                        <span>📄</span>
                        My Applications
                    </Link>


                    <Link
                        to="/saved-jobs"
                        className="application-nav-link"
                    >
                        <span>🔖</span>
                        Saved Jobs
                    </Link>


                    <p className="application-nav-heading">
                        EXPLORE
                    </p>


                    <Link
                        to="/scholarships"
                        className="application-nav-link"
                    >
                        <span>🎓</span>
                        Scholarships
                    </Link>


                    <Link
                        to="/government-jobs"
                        className="application-nav-link"
                    >
                        <span>🏛</span>
                        Government Jobs
                    </Link>


                    <p className="application-nav-heading">
                        ACCOUNT
                    </p>


                    <Link
                        to="/profile"
                        className="application-nav-link"
                    >
                        <span>👤</span>
                        My Profile
                    </Link>


                    <Link
                        to="/settings"
                        className="application-nav-link"
                    >
                        <span>⚙</span>
                        Settings
                    </Link>

                </nav>


                <div className="application-sidebar-bottom">

                    <div className="application-career-tip">

                        <span>
                            📄
                        </span>

                        <div>

                            <strong>
                                Application Tip
                            </strong>

                            <p>
                                Keep your resume updated
                                before applying.
                            </p>

                        </div>

                    </div>


                    <button className="application-logout">

                        <span>
                            ↪
                        </span>

                        Logout

                    </button>

                </div>

            </aside>


            {/* =================================
                MAIN
            ================================= */}

            <main className="application-main">


                {/* TOPBAR */}

                <header className="application-topbar">


                    <div className="application-mobile-menu">
                        ☰
                    </div>


                    <div className="application-search">

                        <span>
                            🔍
                        </span>

                        <input
                            type="text"
                            placeholder="Search jobs, companies..."
                        />

                    </div>


                    <div className="application-top-right">

                        <button className="application-notification">
                            🔔
                            <span></span>
                        </button>


                        <div className="application-user">

                            <div className="application-avatar">
                                L
                            </div>

                            <div>

                                <strong>
                                    Lokesh Patil
                                </strong>

                                <small>
                                    Student
                                </small>

                            </div>

                            <span>
                                ▾
                            </span>

                        </div>

                    </div>

                </header>


                {/* =================================
                    CONTENT
                ================================= */}

                <div className="application-content">


                    <Link
                        to={`/jobs/${id || 1}`}
                        className="application-back"
                    >
                        ← Back to Job Details
                    </Link>


                    {/* PAGE HEADER */}

                    <div className="application-heading">

                        <div>

                            <span>
                                JOB APPLICATION
                            </span>

                            <h1>
                                Apply for this position
                            </h1>

                            <p>
                                Complete your details carefully
                                before submitting your application.
                            </p>

                        </div>

                    </div>


                    {/* =================================
                        JOB SUMMARY
                    ================================= */}

                    <section className="application-job-card">

                        <div className="application-company-logo">
                            T
                        </div>


                        <div>

                            <span>
                                TechNova Solutions
                            </span>

                            <h2>
                                Java Full Stack Developer
                            </h2>

                            <div className="application-job-meta">

                                <span>
                                    📍 Pune, Maharashtra
                                </span>

                                <span>
                                    💰 ₹5L - ₹8L
                                </span>

                                <span>
                                    💼 Full Time
                                </span>

                            </div>

                        </div>

                    </section>


                    {/* =================================
                        FORM
                    ================================= */}

                    <form
                        className="application-form"
                        onSubmit={handleSubmit}
                    >


                        {/* PERSONAL INFORMATION */}

                        <section className="application-section">

                            <div className="application-section-title">

                                <span>
                                    01
                                </span>

                                <div>

                                    <small>
                                        PERSONAL DETAILS
                                    </small>

                                    <h2>
                                        Your Information
                                    </h2>

                                </div>

                            </div>


                            <div className="application-form-grid">


                                <div className="application-field">

                                    <label>
                                        FULL NAME *
                                    </label>

                                    <input
                                        type="text"
                                        name="fullName"
                                        value={formData.fullName}
                                        onChange={handleChange}
                                        placeholder="Enter your full name"
                                        required
                                    />

                                </div>


                                <div className="application-field">

                                    <label>
                                        EMAIL ADDRESS *
                                    </label>

                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="Enter your email"
                                        required
                                    />

                                </div>


                                <div className="application-field">

                                    <label>
                                        MOBILE NUMBER *
                                    </label>

                                    <input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        placeholder="Enter your mobile number"
                                        required
                                    />

                                </div>


                                <div className="application-field">

                                    <label>
                                        CURRENT LOCATION *
                                    </label>

                                    <input
                                        type="text"
                                        name="location"
                                        value={formData.location}
                                        onChange={handleChange}
                                        placeholder="City, State"
                                        required
                                    />

                                </div>

                            </div>

                        </section>


                        {/* EDUCATION */}

                        <section className="application-section">

                            <div className="application-section-title">

                                <span>
                                    02
                                </span>

                                <div>

                                    <small>
                                        EDUCATION & EXPERIENCE
                                    </small>

                                    <h2>
                                        Professional Background
                                    </h2>

                                </div>

                            </div>


                            <div className="application-form-grid">


                                <div className="application-field">

                                    <label>
                                        HIGHEST QUALIFICATION *
                                    </label>

                                    <select
                                        name="qualification"
                                        value={formData.qualification}
                                        onChange={handleChange}
                                        required
                                    >

                                        <option value="">
                                            Select qualification
                                        </option>

                                        <option>
                                            10th Pass
                                        </option>

                                        <option>
                                            12th Pass
                                        </option>

                                        <option>
                                            Diploma
                                        </option>

                                        <option>
                                            BE / B.Tech
                                        </option>

                                        <option>
                                            BCA
                                        </option>

                                        <option>
                                            MCA
                                        </option>

                                        <option>
                                            Other Graduate
                                        </option>

                                    </select>

                                </div>


                                <div className="application-field">

                                    <label>
                                        EXPERIENCE *
                                    </label>

                                    <select
                                        name="experience"
                                        value={formData.experience}
                                        onChange={handleChange}
                                        required
                                    >

                                        <option value="">
                                            Select experience
                                        </option>

                                        <option>
                                            Fresher
                                        </option>

                                        <option>
                                            0 - 1 Year
                                        </option>

                                        <option>
                                            1 - 2 Years
                                        </option>

                                        <option>
                                            2 - 5 Years
                                        </option>

                                        <option>
                                            5+ Years
                                        </option>

                                    </select>

                                </div>


                                <div className="application-field full-width">

                                    <label>
                                        SKILLS *
                                    </label>

                                    <input
                                        type="text"
                                        name="skills"
                                        value={formData.skills}
                                        onChange={handleChange}
                                        placeholder="Java, Spring Boot, React, SQL..."
                                        required
                                    />

                                    <small>
                                        Separate multiple skills with commas.
                                    </small>

                                </div>

                            </div>

                        </section>


                        {/* RESUME */}

                        <section className="application-section">

                            <div className="application-section-title">

                                <span>
                                    03
                                </span>

                                <div>

                                    <small>
                                        CAREER DOCUMENT
                                    </small>

                                    <h2>
                                        Resume
                                    </h2>

                                </div>

                            </div>


                            <div className="application-resume-box">

                                <div className="application-resume-icon">
                                    📄
                                </div>


                                <div>

                                    <strong>
                                        Upload your resume
                                    </strong>

                                    <p>
                                        PDF, DOC or DOCX • Maximum 5MB
                                    </p>

                                </div>


                                <label className="application-upload-btn">

                                    Choose File

                                    <input
                                        type="file"
                                        accept=".pdf,.doc,.docx"
                                    />

                                </label>

                            </div>

                        </section>


                        {/* COVER LETTER */}

                        <section className="application-section">

                            <div className="application-section-title">

                                <span>
                                    04
                                </span>

                                <div>

                                    <small>
                                        INTRODUCTION
                                    </small>

                                    <h2>
                                        Cover Letter
                                    </h2>

                                </div>

                            </div>


                            <div className="application-field">

                                <label>
                                    COVER LETTER
                                </label>

                                <textarea
                                    name="coverLetter"
                                    value={formData.coverLetter}
                                    onChange={handleChange}
                                    rows="7"
                                    placeholder="Tell the recruiter why you are a good fit for this role..."
                                />

                                <small>
                                    A short and relevant introduction
                                    can make your application stronger.
                                </small>

                            </div>

                        </section>


                        {/* TERMS */}

                        <div className="application-terms">

                            <label>

                                <input
                                    type="checkbox"
                                    required
                                />

                                <span>
                                    I confirm that the information
                                    provided by me is accurate and
                                    complete.
                                </span>

                            </label>

                        </div>


                        {/* ACTIONS */}

                        <div className="application-actions">

                            <Link
                                to={`/jobs/${id || 1}`}
                                className="application-cancel-btn"
                            >
                                Cancel
                            </Link>


                            <button
                                type="submit"
                                className="application-submit-btn"
                            >
                                Submit Application →
                            </button>

                        </div>


                    </form>

                </div>

            </main>

        </div>
    );
}

export default ApplicationForm;