import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

import "./../styles/JobDetails.css";

function JobDetails() {

    const { jobId, id } = useParams();

    const currentJobId = jobId || id;

    console.log("JOB ID FROM URL:", currentJobId);

    const [saved, setSaved] = useState(false);
    const [job, setJob] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        axios
            .get(`http://localhost:8085/jobs/${currentJobId}`)
            .then((response) => {

                console.log(
                    "Job Details API Response:",
                    response.data
                );

                setJob(response.data.data);
                setLoading(false);
            })
            .catch((error) => {

                console.error(
                    "Job Details API Error:",
                    error
                );

                setError(
                    error.response?.data?.message ||
                    "Unable to load job details."
                );

                setLoading(false);
            });

    }, [currentJobId]);


        if (loading) {
    return (
        <div className="job-details-page">

            <div className="job-details-content">

                <h2>
                    Loading job details...
                </h2>

            </div>

        </div>
    );
}


if (error || !job) {
    return (
        <div className="job-details-page">

            <div className="job-details-content">

                <h2>
                    {error || "Job not found."}
                </h2>

                <Link
                    to="/jobs"
                    className="job-back-link"
                >
                    ← Back to Jobs
                </Link>

            </div>

        </div>
    );
}

    return (

        <div className="job-details-page">


            {/* =================================
                LEFT SIDEBAR
            ================================= */}

            <aside className="job-details-sidebar">


                {/* LOGO */}

                <div className="job-details-logo">

                    <div className="job-details-logo-icon">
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


                {/* NAVIGATION */}

                <nav className="job-details-nav">

                    <p>
                        MAIN MENU
                    </p>


                    <Link
                        to="/student-dashboard"
                        className="job-details-nav-link"
                    >
                        <span>⌂</span>
                        Dashboard
                    </Link>


                    <Link
                        to="/jobs"
                        className="job-details-nav-link active"
                    >
                        <span>💼</span>
                        Find Jobs
                    </Link>


                    <Link
                        to="/applications"
                        className="job-details-nav-link"
                    >
                        <span>📄</span>
                        My Applications
                    </Link>


                    <Link
                        to="/saved-jobs"
                        className="job-details-nav-link"
                    >
                        <span>🔖</span>
                        Saved Jobs
                    </Link>


                    <p className="job-details-nav-heading">
                        EXPLORE
                    </p>


                    <Link
                        to="/scholarships"
                        className="job-details-nav-link"
                    >
                        <span>🎓</span>
                        Scholarships
                    </Link>


                    <Link
                        to="/government-jobs"
                        className="job-details-nav-link"
                    >
                        <span>🏛</span>
                        Government Jobs
                    </Link>


                    <p className="job-details-nav-heading">
                        ACCOUNT
                    </p>


                    <Link
                        to="/profile"
                        className="job-details-nav-link"
                    >
                        <span>👤</span>
                        My Profile
                    </Link>


                    <Link
                        to="/settings"
                        className="job-details-nav-link"
                    >
                        <span>⚙</span>
                        Settings
                    </Link>

                </nav>


                {/* SIDEBAR BOTTOM */}

                <div className="job-details-sidebar-bottom">


                    <div className="job-details-career-tip">

                        <span>
                            ✨
                        </span>

                        <div>

                            <strong>
                                Career Tip
                            </strong>

                            <p>
                                Keep your profile updated
                                to get better opportunities.
                            </p>

                        </div>

                    </div>


                    <button className="job-details-logout">

                        <span>
                            ↪
                        </span>

                        Logout

                    </button>

                </div>

            </aside>


            {/* =================================
                MAIN AREA
            ================================= */}

            <main className="job-details-main">


                {/* TOP BAR */}

                <header className="job-details-topbar">


                    <div className="job-details-mobile-menu">
                        ☰
                    </div>


                    <div className="job-details-top-search">

                        <span>
                            🔍
                        </span>

                        <input
                            type="text"
                            placeholder="Search jobs, companies..."
                        />

                    </div>


                    <div className="job-details-top-right">


                        <button className="job-details-notification">
                            🔔
                            <span></span>
                        </button>


                        <div className="job-details-profile">

                            <div className="job-details-avatar">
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
                    PAGE CONTENT
                ================================= */}

                <div className="job-details-content">


                    {/* BACK */}

                    <Link
                        to="/jobs"
                        className="job-back-link"
                    >
                        ← Back to Jobs
                    </Link>


                    {/* =================================
                        JOB HEADER
                    ================================= */}

                    <section className="job-details-header-card">


                        <div className="job-company-large-logo">
                            {job.logo}
                        </div>


                        <div className="job-header-info">

                            <span className="job-company-label">
                                 {job.companyName}
                            </span>

                            <h1>
                                {job.jobTitle}
                            </h1>


                            <div className="job-header-meta">

                                <span>
                                    📍 {job.city}, {job.state}
                                </span>

                                <span>
                                    💰₹{job.minimumSalary} - ₹{job.maximumSalary} 
                                </span>

                                <span>
                                    💼 {job.employmentType}
                                </span>

                                <span>
                                    🧑‍💻  {job.experienceRequired}
                                </span>

                            </div>


                            <div className="job-header-tags">

                                <span>
                                    {job.category}
                                </span>

                                <span>
                                    {job.type}
                                </span>

                            </div>

                        </div>


                        <div className="job-header-actions">


                            <button
                                className={`job-save-large ${
                                    saved ? "saved" : ""
                                }`}
                                onClick={() =>
                                    setSaved(!saved)
                                }
                            >
                                {saved ? "♥" : "♡"}
                            </button>


                            <button className="job-share-btn">
                                ↗
                            </button>

                        </div>

                    </section>


                    {/* =================================
                        BODY GRID
                    ================================= */}

                    <div className="job-details-grid">


                        {/* =================================
                            LEFT CONTENT
                        ================================= */}

                        <section className="job-description-column">


                            {/* ABOUT JOB */}

                            <div className="job-info-section">

                                <span className="job-section-label">
                                    JOB OVERVIEW
                                </span>

                                <h2>
                                    About this role
                                </h2>

                                <p>
                                   {job.jobDescription}
                                </p>

                            </div>


                            {/* RESPONSIBILITIES */}

                            <div className="job-info-section">

                                <span className="job-section-label">
                                    WHAT YOU'LL DO
                                </span>

                                <h2>
                                    Responsibilities
                                </h2>


                                <div className="responsibility-list">

                                    {[
                                        "Develop and maintain scalable applications.",
                                        "Build and integrate REST APIs.",
                                        "Work with frontend and backend technologies.",
                                        "Write clean and maintainable code.",
                                        "Debug application issues and improve performance.",
                                        "Participate in team discussions and code reviews."
                                    ].map((item, index) => (

                                        <div
                                            className="responsibility-item"
                                            key={index}
                                        >

                                            <span>
                                                ✓
                                            </span>

                                            <p>
                                                {item}
                                            </p>

                                        </div>

                                    ))}

                                </div>

                            </div>


                            {/* SKILLS */}

                            <div className="job-info-section">

                                <span className="job-section-label">
                                    REQUIREMENTS
                                </span>

                                <h2>
                                    Required Skills
                                </h2>


                                <div className="skills-list">

                                  {job.skillsRequired
                                        ? job.skillsRequired
                                            .split(",")
                                            .map((skill, index) => (
                                                <span key={index}>
                                                    {skill.trim()}
                                                </span>
                                            ))
                                        : null
                                    }

                                </div>

                            </div>


                            {/* QUALIFICATION */}

                            <div className="job-info-section">

                                <span className="job-section-label">
                                    ELIGIBILITY
                                </span>

                                <h2>
                                    Qualification
                                </h2>

                                <div className="qualification-box">

                                    <span>
                                        🎓
                                    </span>

                                    <div>

                                        <strong>
                                            Educational Qualification
                                        </strong>

                                        <p>
                                            {job.qualification}
                                        </p>

                                    </div>

                                </div>

                            </div>

                        </section>


                        {/* =================================
                            RIGHT SIDEBAR
                        ================================= */}

                        <aside className="job-apply-column">


                            {/* APPLY CARD */}

                            <div className="job-apply-card">

                                <div>

                                    <span className="apply-label">
                                        READY TO APPLY?
                                    </span>

                                    <h2>
                                        Take the next step
                                    </h2>

                                    <p>
                                        Apply now and take your
                                        career forward.
                                    </p>

                                </div>


                                <Link
                                    to={`/applications/${job.jobId}`}
                                    className="apply-now-btn"
                                >
                                    Apply Now →
                                </Link>


                                <div className="apply-deadline">

                                    <span>
                                        📅
                                    </span>

                                    <div>

                                        <small>
                                            Application Deadline
                                        </small>

                                        <strong>
                                             {job.applicationDeadline}
                                        </strong>

                                    </div>

                                </div>

                            </div>


                            {/* JOB SUMMARY */}

                            <div className="job-summary-card">

                                <span className="job-section-label">
                                    JOB DETAILS
                                </span>

                                <h3>
                                    Job Summary
                                </h3>


                                <div className="summary-item">

                                    <span>
                                        💼
                                    </span>

                                    <div>
                                        <small>
                                            Job Type
                                        </small>

                                        <strong>
                                            {job.type}
                                        </strong>
                                    </div>

                                </div>


                                <div className="summary-item">

                                    <span>
                                        💰
                                    </span>

                                    <div>
                                        <small>
                                            Salary
                                        </small>

                                        <strong>
                                            {job.salary}
                                        </strong>
                                    </div>

                                </div>


                                <div className="summary-item">

                                    <span>
                                        👥
                                    </span>

                                    <div>
                                        <small>
                                            Vacancies
                                        </small>

                                        <strong>
                                            {job.vacancies}
                                        </strong>
                                    </div>

                                </div>


                                <div className="summary-item">

                                    <span>
                                        📍
                                    </span>

                                    <div>
                                        <small>
                                            Location
                                        </small>

                                        <strong>
                                            {job.location}
                                        </strong>
                                    </div>

                                </div>


                                <div className="summary-item">

                                    <span>
                                        🕒
                                    </span>

                                    <div>
                                        <small>
                                            Posted
                                        </small>

                                        <strong>
                                            {job.posted}
                                        </strong>
                                    </div>

                                </div>

                            </div>


                            {/* COMPANY CARD */}

                            <div className="company-card">

                                <span className="job-section-label">
                                    COMPANY
                                </span>


                                <div className="company-card-top">

                                    <div className="company-small-logo">
                                       {job.companyName?.charAt(0)}
                                    </div>

                                    <div>

                                        <strong>
                                            {job.companyName}
                                        </strong>

                                        <small>
                                            Technology Company
                                        </small>

                                    </div>

                                </div>


                                <button className="company-profile-btn">
                                    View Company →
                                </button>

                            </div>

                        </aside>

                    </div>

                </div>

            </main>

        </div>
    );
}

export default JobDetails;