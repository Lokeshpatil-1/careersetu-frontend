import { Link, useNavigate } from "react-router-dom";
import "./../styles/StudentDashboard.css";

import CommonStudentSidebar from "./../components/CommonStudentSidebar";

function StudentDashboard() {

    const navigate = useNavigate();

    const fullName =
        localStorage.getItem("fullName") ||
        "Student";

    const email =
        localStorage.getItem("email") ||
        "";

    const handleLogout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("userId");
        localStorage.removeItem("role");
        localStorage.removeItem("fullName");
        localStorage.removeItem("email");

        navigate("/login");
    };

    const jobs = [
        {
            id: 1,
            company: "TechNova Solutions",
            title: "Java Full Stack Developer",
            location: "Pune, Maharashtra",
            salary: "₹5L - ₹8L",
            type: "Full Time",
            logo: "T"
        },
        {
            id: 2,
            company: "Infosphere Technologies",
            title: "Frontend Developer",
            location: "Mumbai, Maharashtra",
            salary: "₹4L - ₹7L",
            type: "Full Time",
            logo: "I"
        },
        {
            id: 3,
            company: "NextGen Systems",
            title: "Software Engineer",
            location: "Bangalore, Karnataka",
            salary: "₹6L - ₹10L",
            type: "Full Time",
            logo: "N"
        }
    ];


    return (

        <div className="student-dashboard">


            {/* ================= SIDEBAR ================= */}

            <CommonStudentSidebar />

            {/* ================= MAIN CONTENT ================= */}

            <main className="dashboard-main">


                {/* TOP BAR */}

                <header className="dashboard-topbar">

                    <div className="mobile-menu">
                        ☰
                    </div>


                    <div className="dashboard-search">

                        <span>
                            🔍
                        </span>

                        <input
                            type="text"
                            placeholder="Search jobs, companies..."
                        />

                    </div>


                    <div className="topbar-right">

                        <button className="notification-btn">
                            🔔
                            <span></span>
                        </button>


                        <div className="topbar-profile">

                            <div className="profile-avatar">
                                {fullName.charAt(0).toUpperCase()}
                            </div>

                            <div className="profile-info">

                                <strong>
                                    {fullName}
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


                {/* PAGE CONTENT */}

                <div className="dashboard-content">


                    {/* WELCOME */}

                    <section className="dashboard-welcome">

                        <div>

                            <span className="welcome-label">
                                STUDENT DASHBOARD
                            </span>

                            <h1>
                                Good Evening, {fullName} 👋
                            </h1>

                            <p>
                                Ready to discover your next
                                career opportunity?
                            </p>

                        </div>


                        <Link
                            to="/jobs"
                            className="explore-jobs-btn"
                        >
                            Explore Jobs →
                        </Link>

                    </section>


                    {/* STATS */}

                    <section className="dashboard-stats">


                        <div className="stat-card">

                            <div className="stat-icon purple">
                                📄
                            </div>

                            <div>

                                <span>
                                    Applications
                                </span>

                                <strong>
                                    06
                                </strong>

                                <small>
                                    +2 this week
                                </small>

                            </div>

                        </div>


                        <div className="stat-card">

                            <div className="stat-icon pink">
                                🔖
                            </div>

                            <div>

                                <span>
                                    Saved Jobs
                                </span>

                                <strong>
                                    12
                                </strong>

                                <small>
                                    3 new matches
                                </small>

                            </div>

                        </div>


                        <div className="stat-card">

                            <div className="stat-icon blue">
                                👤
                            </div>

                            <div>

                                <span>
                                    Profile
                                </span>

                                <strong>
                                    80%
                                </strong>

                                <small>
                                    Almost complete
                                </small>

                            </div>

                        </div>


                        <div className="stat-card">

                            <div className="stat-icon green">
                                👁
                            </div>

                            <div>

                                <span>
                                    Profile Views
                                </span>

                                <strong>
                                    48
                                </strong>

                                <small>
                                    +18% this week
                                </small>

                            </div>

                        </div>

                    </section>


                    {/* TWO COLUMN */}

                    <div className="dashboard-grid">


                        {/* RECOMMENDED JOBS */}

                        <section className="dashboard-section jobs-section">

                            <div className="section-heading">

                                <div>

                                    <span>
                                        CAREER OPPORTUNITIES
                                    </span>

                                    <h2>
                                        Recommended Jobs
                                    </h2>

                                </div>

                                <Link to="/jobs">
                                    View All →
                                </Link>

                            </div>


                            <div className="dashboard-jobs">

                                {jobs.map((job) => (

                                    <div
                                        className="dashboard-job-card"
                                        key={job.id}
                                    >

                                        <div className="job-company-logo">
                                            {job.logo}
                                        </div>


                                        <div className="dashboard-job-info">

                                            <span className="job-company">
                                                {job.company}
                                            </span>

                                            <h3>
                                                {job.title}
                                            </h3>

                                            <div className="job-meta">

                                                <span>
                                                    📍 {job.location}
                                                </span>

                                                <span>
                                                    💰 {job.salary}
                                                </span>

                                            </div>


                                            <span className="job-type">
                                                {job.type}
                                            </span>

                                        </div>


                                        <button className="save-job-btn">
                                            ♡
                                        </button>

                                    </div>

                                ))}

                            </div>

                        </section>


                        {/* PROFILE COMPLETION */}

                        <section className="dashboard-section profile-section">

                            <div className="section-heading">

                                <div>

                                    <span>
                                        YOUR PROFILE
                                    </span>

                                    <h2>
                                        Profile Strength
                                    </h2>

                                </div>

                                <Link to="/profile">
                                    Edit
                                </Link>

                            </div>


                            <div className="profile-strength">

                                <div className="strength-circle">

                                    <div>
                                        <strong>
                                            80%
                                        </strong>

                                        <small>
                                            Complete
                                        </small>
                                    </div>

                                </div>


                                <p>
                                    You're almost there!
                                    Complete your profile to
                                    increase your chances of
                                    getting noticed.
                                </p>


                                <div className="strength-progress">

                                    <div></div>

                                </div>


                                <div className="profile-checks">

                                    <div>
                                        <span>✓</span>
                                        Basic Information
                                    </div>

                                    <div>
                                        <span>✓</span>
                                        Education
                                    </div>

                                    <div className="incomplete">
                                        <span>+</span>
                                        Add Skills
                                    </div>

                                    <div className="incomplete">
                                        <span>+</span>
                                        Upload Resume
                                    </div>

                                </div>


                                <Link
                                    to="/profile"
                                    className="complete-profile-btn"
                                >
                                    Complete Profile →
                                </Link>

                            </div>

                        </section>

                    </div>


                    {/* LOWER SECTION */}

                    <div className="dashboard-lower-grid">


                        {/* APPLICATION STATUS */}

                        <section className="dashboard-section application-section">

                            <div className="section-heading">

                                <div>

                                    <span>
                                        APPLICATION TRACKER
                                    </span>

                                    <h2>
                                        Recent Applications
                                    </h2>

                                </div>

                                <Link to="/applications">
                                    View All →
                                </Link>

                            </div>


                            <div className="application-list">


                                <div className="application-row">

                                    <div className="application-logo">
                                        T
                                    </div>

                                    <div className="application-details">

                                        <strong>
                                            Java Full Stack Developer
                                        </strong>

                                        <span>
                                            TechNova Solutions
                                        </span>

                                    </div>

                                    <span className="application-status interview">
                                        Interview
                                    </span>

                                </div>


                                <div className="application-row">

                                    <div className="application-logo">
                                        I
                                    </div>

                                    <div className="application-details">

                                        <strong>
                                            Frontend Developer
                                        </strong>

                                        <span>
                                            Infosphere Technologies
                                        </span>

                                    </div>

                                    <span className="application-status review">
                                        Under Review
                                    </span>

                                </div>


                                <div className="application-row">

                                    <div className="application-logo">
                                        N
                                    </div>

                                    <div className="application-details">

                                        <strong>
                                            Software Engineer
                                        </strong>

                                        <span>
                                            NextGen Systems
                                        </span>

                                    </div>

                                    <span className="application-status applied">
                                        Applied
                                    </span>

                                </div>


                            </div>

                        </section>


                        {/* QUICK ACTIONS */}

                        <section className="dashboard-section quick-section">

                            <div className="section-heading">

                                <div>

                                    <span>
                                        EXPLORE
                                    </span>

                                    <h2>
                                        Quick Actions
                                    </h2>

                                </div>

                            </div>


                            <div className="quick-actions">


                                <Link
                                    to="/jobs"
                                    className="quick-action"
                                >

                                    <span>
                                        💼
                                    </span>

                                    <div>
                                        <strong>
                                            Find Jobs
                                        </strong>

                                        <small>
                                            Explore opportunities
                                        </small>
                                    </div>

                                    <b>
                                        →
                                    </b>

                                </Link>


                                <Link
                                    to="/scholarships"
                                    className="quick-action"
                                >

                                    <span>
                                        🎓
                                    </span>

                                    <div>
                                        <strong>
                                            Scholarships
                                        </strong>

                                        <small>
                                            Find financial support
                                        </small>
                                    </div>

                                    <b>
                                        →
                                    </b>

                                </Link>


                                <Link
                                    to="/government-jobs"
                                    className="quick-action"
                                >

                                    <span>
                                        🏛
                                    </span>

                                    <div>
                                        <strong>
                                            Government Jobs
                                        </strong>

                                        <small>
                                            Explore govt opportunities
                                        </small>
                                    </div>

                                    <b>
                                        →
                                    </b>

                                </Link>


                            </div>

                        </section>

                    </div>


                </div>

            </main>

        </div>
    );
}

export default StudentDashboard;