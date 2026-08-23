import { useState } from "react";
import { Link } from "react-router-dom";

import "./../styles/GovernmentJobs.css";


function GovernmentJobs() {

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


    return (

        <div className="government-public-page">


            {/* =========================================
                PUBLIC TOP NAVBAR
            ========================================= */}

            <header className="government-public-topbar">

                <div className="government-public-search">

                    <span>
                        🔍
                    </span>

                    <input
                        type="text"
                        placeholder="Search government jobs..."
                    />

                </div>


                <div className="government-public-right">

                    <span>
                        🇮🇳 Government Opportunities
                    </span>

                </div>

            </header>


            {/* =========================================
                MAIN
            ========================================= */}

            <main className="government-public-main">


                <div className="government-public-content">


                    {/* =========================================
                        HERO
                    ========================================= */}

                    <section className="government-public-hero">


                        <div className="government-public-hero-text">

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


                            <div className="government-public-hero-stats">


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


                        <div className="government-public-hero-visual">

                            <div className="government-public-building">
                                🏛️
                            </div>


                            <div className="government-public-ring ring-one">
                            </div>


                            <div className="government-public-ring ring-two">
                            </div>


                            <div className="government-public-floating-card govt-card-one">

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


                            <div className="government-public-floating-card govt-card-two">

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


                    {/* =========================================
                        FILTER SECTION
                    ========================================= */}

                    <section className="government-public-filter-section">


                        <div className="government-public-filter-header">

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


                        <div className="government-public-filters">


                            {/* JOB TYPE */}

                            <div className="government-public-filter-group">

                                <label>
                                    JOB TYPE
                                </label>


                                <div className="government-public-filter-buttons">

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

                            <div className="government-public-filter-group">

                                <label>
                                    LOCATION
                                </label>


                                <div className="government-public-filter-buttons">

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
                                className="government-public-qualification"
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


                    {/* =========================================
                        JOB LIST
                    ========================================= */}

                    <section className="government-public-job-section">


                        {filteredJobs.map((job) => (

                            <article
                                className="government-public-job-card"
                                key={job.id}
                            >


                                <div className="government-public-job-logo">
                                    {job.logo}
                                </div>


                                <div className="government-public-job-info">


                                    <div className="government-public-job-title-row">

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


                                    <p className="government-public-department">
                                        {job.department}
                                    </p>


                                    <div className="government-public-job-meta">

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


                                    <div className="government-public-job-tags">

                                        <span>
                                            {job.type} Government
                                        </span>


                                        <span>
                                            Verified
                                        </span>

                                    </div>

                                </div>


                                <div className="government-public-job-actions">


                                    <button
                                        type="button"
                                        className={
                                            savedJobs.includes(job.id)
                                                ? "government-public-save saved"
                                                : "government-public-save"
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
                                        className="government-public-view-btn"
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

                            <div className="government-public-empty">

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


export default GovernmentJobs;