import { Link } from "react-router-dom";
import { useState } from "react";

import CommonStudentSidebar from "./CommonStudentSidebar";
import "./../styles/SavedJobs.css";


function StudentSavedJobs() {

    const [savedJobs, setSavedJobs] = useState([
        {
            id: 1,
            company: "TechNova Solutions",
            title: "Java Full Stack Developer",
            location: "Pune, Maharashtra",
            salary: "₹5L - ₹8L",
            experience: "0-2 Years",
            type: "Full Time",
            category: "IT & Software",
            logo: "T",
            savedDate: "10 August 2026"
        },
        {
            id: 2,
            company: "Infosphere Technologies",
            title: "Frontend Developer",
            location: "Mumbai, Maharashtra",
            salary: "₹4L - ₹7L",
            experience: "0-1 Years",
            type: "Full Time",
            category: "IT & Software",
            logo: "I",
            savedDate: "08 August 2026"
        },
        {
            id: 3,
            company: "NextGen Systems",
            title: "Software Engineer",
            location: "Bangalore, Karnataka",
            salary: "₹6L - ₹10L",
            experience: "1-3 Years",
            type: "Full Time",
            category: "IT & Software",
            logo: "N",
            savedDate: "06 August 2026"
        },
        {
            id: 4,
            company: "DataSphere India",
            title: "Python Developer",
            location: "Hyderabad, Telangana",
            salary: "₹5L - ₹9L",
            experience: "0-2 Years",
            type: "Full Time",
            category: "IT & Software",
            logo: "D",
            savedDate: "04 August 2026"
        }
    ]);


    /* =========================================
       REMOVE SAVED JOB
    ========================================= */

    const removeJob = (id) => {

        setSavedJobs(
            savedJobs.filter(
                (job) => job.id !== id
            )
        );
    };


    return (

        <div className="saved-jobs-page">


            {/* =========================================
                COMMON STUDENT SIDEBAR
            ========================================= */}

            <CommonStudentSidebar />


            {/* =========================================
                MAIN
            ========================================= */}

            <main className="saved-main">


                {/* =========================================
                    TOPBAR
                ========================================= */}

                <header className="saved-topbar">


                    <div className="saved-mobile-menu">
                        ☰
                    </div>


                    <div className="saved-search">

                        <span>
                            🔍
                        </span>

                        <input
                            type="text"
                            placeholder="Search jobs, companies..."
                        />

                    </div>


                    <div className="saved-top-right">


                        <button
                            type="button"
                            className="saved-notification"
                        >
                            🔔
                            <span></span>
                        </button>


                        <div className="saved-profile">


                            <div className="saved-avatar">

                                {(
                                    localStorage.getItem("fullName") ||
                                    "Student"
                                ).charAt(0).toUpperCase()}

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


                {/* =========================================
                    CONTENT
                ========================================= */}

                <div className="saved-content">


                    {/* =========================================
                        TITLE
                    ========================================= */}

                    <section className="saved-title">


                        <div>

                            <span>
                                YOUR SHORTLIST
                            </span>

                            <h1>
                                Saved Jobs
                            </h1>

                            <p>
                                Keep track of the opportunities
                                you don't want to miss.
                            </p>

                        </div>


                        <Link
                            to="/student/jobs"
                            className="saved-find-btn"
                        >
                            + Find More Jobs
                        </Link>

                    </section>


                    {/* =========================================
                        SUMMARY
                    ========================================= */}

                    <div className="saved-summary">


                        <div className="saved-summary-icon">
                            🔖
                        </div>


                        <div>

                            <span>
                                SAVED OPPORTUNITIES
                            </span>

                            <strong>
                                {savedJobs.length}
                            </strong>

                        </div>


                        <div className="saved-summary-line"></div>


                        <p>
                            Review your saved jobs and
                            apply before they expire.
                        </p>

                    </div>


                    {/* =========================================
                        JOB LIST
                    ========================================= */}

                    {savedJobs.length > 0 ? (

                        <section className="saved-job-list">


                            {savedJobs.map((job) => (

                                <article
                                    className="saved-job-card"
                                    key={job.id}
                                >


                                    {/* COMPANY LOGO */}

                                    <div className="saved-company-logo">
                                        {job.logo}
                                    </div>


                                    {/* JOB INFO */}

                                    <div className="saved-job-info">


                                        <span className="saved-company-name">
                                            {job.company}
                                        </span>


                                        <h3>
                                            {job.title}
                                        </h3>


                                        <div className="saved-job-meta">


                                            <span>
                                                📍 {job.location}
                                            </span>


                                            <span>
                                                💰 {job.salary}
                                            </span>


                                            <span>
                                                💼 {job.experience}
                                            </span>

                                        </div>


                                        <div className="saved-job-tags">


                                            <span>
                                                {job.type}
                                            </span>


                                            <span>
                                                {job.category}
                                            </span>

                                        </div>

                                    </div>


                                    {/* RIGHT AREA */}

                                    <div className="saved-job-actions">


                                        <div className="saved-date">

                                            <small>
                                                Saved on
                                            </small>

                                            <span>
                                                {job.savedDate}
                                            </span>

                                        </div>


                                        <Link
                                            to={`/jobs/${job.id}`}
                                            className="saved-view-btn"
                                        >
                                            View Details →
                                        </Link>


                                        <button
                                            type="button"
                                            className="remove-saved-btn"
                                            onClick={() =>
                                                removeJob(job.id)
                                            }
                                        >
                                            ♡ Remove
                                        </button>

                                    </div>

                                </article>

                            ))}

                        </section>

                    ) : (


                        /* EMPTY STATE */

                        <section className="saved-empty">


                            <div className="saved-empty-icon">
                                🔖
                            </div>


                            <h2>
                                No saved jobs yet
                            </h2>


                            <p>
                                When you find a job you like,
                                save it here so you can easily
                                come back to it later.
                            </p>


                            <Link
                                to="/student/jobs"
                                className="saved-empty-btn"
                            >
                                Explore Jobs →
                            </Link>

                        </section>

                    )}

                </div>

            </main>

        </div>
    );
}


export default StudentSavedJobs;
