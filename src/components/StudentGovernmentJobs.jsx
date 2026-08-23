import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

import "./../styles/StudentGovernmentJobs.css";


function StudentGovernmentJobs() {

    const navigate = useNavigate();

    const [activeType, setActiveType] = useState("All");
    const [activeState, setActiveState] = useState("All");
    const [activeQualification, setActiveQualification] =
        useState("All Qualifications");

    const [savedJobs, setSavedJobs] = useState([]);


    /* =========================================
       GOVERNMENT JOB DATA
    ========================================= */

    const jobs = [

        {
            id: 1,
            title: "Assistant Loco Pilot",
            department: "Indian Railways",
            organization: "RRB",
            type: "Central",
            state: "All India",
            qualification: "Diploma / ITI",
            vacancies: 18799,
            salary: "₹19,900 - ₹63,200",
            deadline: "28 August 2026",
            status: "Closing Soon",
            logo: "R"
        },

        {
            id: 2,
            title: "Junior Engineer",
            department: "Staff Selection Commission",
            organization: "SSC",
            type: "Central",
            state: "All India",
            qualification: "BE / B.Tech / Diploma",
            vacancies: 2840,
            salary: "₹35,400 - ₹1,12,400",
            deadline: "12 September 2026",
            status: "Active",
            logo: "S"
        },

        {
            id: 3,
            title: "Police Constable",
            department: "Maharashtra Police",
            organization: "Maharashtra Govt.",
            type: "State",
            state: "Maharashtra",
            qualification: "12th Pass",
            vacancies: 12500,
            salary: "₹21,700 - ₹69,100",
            deadline: "18 September 2026",
            status: "Active",
            logo: "M"
        },

        {
            id: 4,
            title: "Clerk / Typist",
            department: "Maharashtra Public Service",
            organization: "MPSC",
            type: "State",
            state: "Maharashtra",
            qualification: "Any Graduate",
            vacancies: 1650,
            salary: "₹25,500 - ₹81,100",
            deadline: "05 September 2026",
            status: "Active",
            logo: "M"
        },

        {
            id: 5,
            title: "Technician Grade III",
            department: "Indian Railways",
            organization: "RRB",
            type: "Central",
            state: "All India",
            qualification: "ITI / Diploma",
            vacancies: 8052,
            salary: "₹19,900 - ₹63,200",
            deadline: "22 September 2026",
            status: "Active",
            logo: "R"
        },

        {
            id: 6,
            title: "Assistant Section Officer",
            department: "Government Secretariat",
            organization: "State Government",
            type: "State",
            state: "Maharashtra",
            qualification: "Any Graduate",
            vacancies: 720,
            salary: "₹44,900 - ₹1,42,400",
            deadline: "30 September 2026",
            status: "Active",
            logo: "G"
        }

    ];


    /* =========================================
       FILTER OPTIONS
    ========================================= */

    const types = [
        "All",
        "Central",
        "State"
    ];


    const states = [
        "All",
        "Maharashtra",
        "All India"
    ];


    const qualifications = [
        "All Qualifications",
        "10th Pass",
        "12th Pass",
        "ITI / Diploma",
        "Any Graduate",
        "BE / B.Tech"
    ];


    /* =========================================
       FILTER JOBS
    ========================================= */

    const filteredJobs = jobs.filter((job) => {

        const typeMatch =
            activeType === "All" ||
            job.type === activeType;


        const stateMatch =
            activeState === "All" ||
            job.state === activeState;


        const qualificationMatch =
            activeQualification === "All Qualifications" ||
            job.qualification
                .toLowerCase()
                .includes(
                    activeQualification
                        .replace(" / ", "/")
                        .toLowerCase()
                );


        return (
            typeMatch &&
            stateMatch &&
            qualificationMatch
        );

    });


    /* =========================================
       SAVE JOB
    ========================================= */

    const toggleSave = (id) => {

        if (savedJobs.includes(id)) {

            setSavedJobs(
                savedJobs.filter(
                    (jobId) => jobId !== id
                )
            );

        } else {

            setSavedJobs([
                ...savedJobs,
                id
            ]);

        }

    };


    /* =========================================
       LOGOUT
    ========================================= */

    const handleLogout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("userId");
        localStorage.removeItem("role");
        localStorage.removeItem("fullName");
        localStorage.removeItem("email");

        navigate("/login", {
            replace: true
        });

    };


    return (

        <div className="student-government-jobs-page">


            {/* =========================================
                STUDENT SIDEBAR
            ========================================= */}

            <aside className="student-government-sidebar">


                {/* LOGO */}

                <div className="student-government-logo">

                    <div className="student-government-logo-icon">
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

                <nav className="student-government-nav">


                    <p>
                        MAIN MENU
                    </p>


                    <Link
                        to="/student-dashboard"
                        className="student-government-nav-link"
                    >
                        <span>⌂</span>
                        Dashboard
                    </Link>


                    <Link
                        to="/student/jobs"
                        className="student-government-nav-link"
                    >
                        <span>💼</span>
                        Find Jobs
                    </Link>


                    <Link
                        to="/student/applications"
                        className="student-government-nav-link"
                    >
                        <span>📄</span>
                        My Applications
                    </Link>


                    <Link
                        to="/student/saved-jobs"
                        className="student-government-nav-link"
                    >
                        <span>🔖</span>
                        Saved Jobs
                    </Link>


                    <p className="student-government-nav-heading">
                        EXPLORE
                    </p>


                    <Link
                        to="/student/scholarships"
                        className="student-government-nav-link"
                    >
                        <span>🎓</span>
                        Scholarships
                    </Link>


                    <Link
                        to="/student/government-jobs"
                        className="student-government-nav-link active"
                    >
                        <span>🏛</span>
                        Government Jobs
                    </Link>


                    <p className="student-government-nav-heading">
                        ACCOUNT
                    </p>


                    <Link
                        to="/student/profile"
                        className="student-government-nav-link"
                    >
                        <span>👤</span>
                        My Profile
                    </Link>


                    <Link
                        to="/student/settings"
                        className="student-government-nav-link"
                    >
                        <span>⚙</span>
                        Settings
                    </Link>


                </nav>


                {/* SIDEBAR BOTTOM */}

                <div className="student-government-sidebar-bottom">


                    <div className="student-government-career-tip">

                        <span>
                            🏛
                        </span>


                        <div>

                            <strong>
                                Government Jobs
                            </strong>


                            <p>
                                Check eligibility and
                                deadlines before applying.
                            </p>

                        </div>

                    </div>


                    <button
                        type="button"
                        className="student-government-logout"
                        onClick={handleLogout}
                    >

                        <span>
                            ↪
                        </span>

                        Logout

                    </button>

                </div>

            </aside>


            {/* =========================================
                STUDENT MAIN AREA
            ========================================= */}

            <main className="student-government-main">


                {/* TOPBAR */}

                <header className="student-government-topbar">


                    <div className="student-government-mobile-menu">
                        ☰
                    </div>


                    <div className="student-government-search">

                        <span>
                            🔍
                        </span>


                        <input
                            type="text"
                            placeholder="Search government jobs..."
                        />

                    </div>


                    <div className="student-government-top-right">


                        <button
                            type="button"
                            className="student-government-notification"
                        >
                            🔔
                            <span></span>
                        </button>


                        <div className="student-government-profile">


                            <div className="student-government-avatar">
                                L
                            </div>


                            <div>

                                <strong>
                                    {localStorage.getItem("fullName") ||
                                        "Student"}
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


                {/* CONTENT */}

                <div className="student-government-content">


                    {/* HERO */}

                    <section className="student-government-hero">


                        <div className="student-government-hero-text">

                            <span>
                                PUBLIC SERVICE CAREERS
                            </span>


                            <h1>

                                Build your career

                                <br />

                                <em>
                                    with Government.
                                </em>

                            </h1>


                            <p>
                                Explore verified government
                                opportunities across India and
                                find the role that matches your
                                qualification.
                            </p>


                            <div className="student-government-hero-stats">


                                <div>

                                    <strong>
                                        25K+
                                    </strong>

                                    <span>
                                        Open Positions
                                    </span>

                                </div>


                                <div>

                                    <strong>
                                        150+
                                    </strong>

                                    <span>
                                        Departments
                                    </span>

                                </div>


                                <div>

                                    <strong>
                                        28
                                    </strong>

                                    <span>
                                        States Covered
                                    </span>

                                </div>

                            </div>

                        </div>


                        {/* HERO VISUAL */}

                        <div className="student-government-hero-visual">


                            <div className="student-government-building">
                                🏛️
                            </div>


                            <div className="student-government-ring ring-one">
                            </div>


                            <div className="student-government-ring ring-two">
                            </div>


                            <div className="student-government-floating-card govt-card-one">


                                <span>
                                    ✓
                                </span>


                                <div>

                                    <strong>
                                        Verified Jobs
                                    </strong>


                                    <small>
                                        Trusted opportunities
                                    </small>

                                </div>

                            </div>


                            <div className="student-government-floating-card govt-card-two">


                                <span>
                                    🇮🇳
                                </span>


                                <div>

                                    <strong>
                                        All India
                                    </strong>


                                    <small>
                                        Central & State
                                    </small>

                                </div>

                            </div>

                        </div>

                    </section>


                    {/* FILTER SECTION */}

                    <section className="student-government-filter-section">


                        <div className="student-government-filter-header">


                            <div>

                                <span>
                                    EXPLORE OPPORTUNITIES
                                </span>


                                <h2>
                                    Find Government Jobs
                                </h2>

                            </div>


                            <strong>
                                {filteredJobs.length} Jobs Found
                            </strong>

                        </div>


                        <div className="student-government-filters">


                            {/* JOB TYPE */}

                            <div className="student-government-filter-group">

                                <label>
                                    JOB TYPE
                                </label>


                                <div className="student-government-filter-buttons">

                                    {types.map((type) => (

                                        <button
                                            type="button"
                                            key={type}
                                            className={
                                                activeType === type
                                                    ? "active"
                                                    : ""
                                            }
                                            onClick={() =>
                                                setActiveType(type)
                                            }
                                        >
                                            {type}
                                        </button>

                                    ))}

                                </div>

                            </div>


                            {/* LOCATION */}

                            <div className="student-government-filter-group">

                                <label>
                                    LOCATION
                                </label>


                                <div className="student-government-filter-buttons">

                                    {states.map((state) => (

                                        <button
                                            type="button"
                                            key={state}
                                            className={
                                                activeState === state
                                                    ? "active"
                                                    : ""
                                            }
                                            onClick={() =>
                                                setActiveState(state)
                                            }
                                        >
                                            {state}
                                        </button>

                                    ))}

                                </div>

                            </div>


                            {/* QUALIFICATION */}

                            <select
                                className="student-government-qualification"
                                value={activeQualification}
                                onChange={(e) =>
                                    setActiveQualification(
                                        e.target.value
                                    )
                                }
                            >

                                {qualifications.map(
                                    (qualification) => (

                                        <option
                                            key={qualification}
                                        >
                                            {qualification}
                                        </option>

                                    )
                                )}

                            </select>

                        </div>

                    </section>


                    {/* JOB LIST */}

                    <section className="student-government-job-section">


                        {filteredJobs.map((job) => (

                            <article
                                className="student-government-job-card"
                                key={job.id}
                            >


                                <div className="student-government-job-logo">
                                    {job.logo}
                                </div>


                                <div className="student-government-job-info">


                                    <div className="student-government-job-title-row">


                                        <div>

                                            <span>
                                                {job.organization}
                                            </span>


                                            <h3>
                                                {job.title}
                                            </h3>

                                        </div>


                                        <span
                                            className={
                                                job.status === "Closing Soon"
                                                    ? "job-status closing"
                                                    : "job-status active"
                                            }
                                        >
                                            {job.status}
                                        </span>

                                    </div>


                                    <p className="student-government-department">
                                        {job.department}
                                    </p>


                                    <div className="student-government-job-meta">

                                        <span>
                                            📍 {job.state}
                                        </span>


                                        <span>
                                            🎓 {job.qualification}
                                        </span>


                                        <span>
                                            👥 {job.vacancies.toLocaleString()} Vacancies
                                        </span>


                                        <span>
                                            💰 {job.salary}
                                        </span>

                                    </div>


                                    <div className="student-government-job-tags">

                                        <span>
                                            {job.type} Government
                                        </span>


                                        <span>
                                            Verified
                                        </span>

                                    </div>

                                </div>


                                <div className="student-government-job-actions">


                                    <button
                                        type="button"
                                        className={
                                            savedJobs.includes(job.id)
                                                ? "student-government-save saved"
                                                : "student-government-save"
                                        }
                                        onClick={() =>
                                            toggleSave(job.id)
                                        }
                                    >

                                        {savedJobs.includes(job.id)
                                            ? "♥ Saved"
                                            : "♡ Save"}

                                    </button>


                                    <Link
                                        to={`/government-jobs/${job.id}`}
                                        className="student-government-view-btn"
                                    >
                                        View Details →
                                    </Link>


                                    <small>
                                        Apply before {job.deadline}
                                    </small>

                                </div>


                            </article>

                        ))}


                        {filteredJobs.length === 0 && (

                            <div className="student-government-empty">

                                <div>
                                    🏛
                                </div>


                                <h3>
                                    No government jobs found
                                </h3>


                                <p>
                                    Try changing your filters
                                    to find more opportunities.
                                </p>

                            </div>

                        )}

                    </section>

                </div>

            </main>

        </div>
    );
}


export default StudentGovernmentJobs;