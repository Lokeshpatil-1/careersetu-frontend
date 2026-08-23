import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

import CommonStudentSidebar from "./CommonStudentSidebar";
import "./../styles/MyApplications.css";


function MyApplications() {

    const [activeFilter, setActiveFilter] = useState("All");
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");


    /* =========================================
       LOAD STUDENT APPLICATIONS
    ========================================= */

    useEffect(() => {

        const userId = localStorage.getItem("userId");


        if (!userId) {

            setError("User not logged in.");
            setLoading(false);

            return;
        }


        axios
            .get(
                `http://localhost:8085/applications/student/${userId}`
            )

            .then((response) => {

                console.log(
                    "My Applications API Response:",
                    response.data
                );

                setApplications(
                    response.data.data || []
                );

                setLoading(false);
            })

            .catch((error) => {

                console.error(
                    "My Applications API Error:",
                    error
                );

                setError(
                    "Unable to load applications."
                );

                setLoading(false);
            });

    }, []);


    /* =========================================
       FILTER APPLICATIONS
    ========================================= */

    const filteredApplications =
        activeFilter === "All"
            ? applications
            : applications.filter(
                (application) => {

                    if (activeFilter === "Applied") {

                        return application.status === "APPLIED";
                    }


                    if (activeFilter === "Under Review") {

                        return application.status === "UNDER_REVIEW";
                    }


                    if (activeFilter === "Shortlisted") {

                        return application.status === "SHORTLISTED";
                    }


                    if (activeFilter === "Rejected") {

                        return application.status === "REJECTED";
                    }


                    return true;
                }
            );


    /* =========================================
       STATUS CLASS
    ========================================= */

    const getStatusClass = (status) => {

        if (status === "SHORTLISTED") {

            return "status-shortlisted";
        }


        if (status === "UNDER_REVIEW") {

            return "status-review";
        }


        if (status === "REJECTED") {

            return "status-rejected";
        }


        if (status === "SELECTED") {

            return "status-selected";
        }


        return "status-applied";
    };


    /* =========================================
       LOADING
    ========================================= */

    if (loading) {

        return (

            <div className="applications-page">

                <CommonStudentSidebar />


                <main className="applications-main">

                    <div className="applications-content">

                        <div className="no-applications">

                            <h3>
                                Loading applications...
                            </h3>

                        </div>

                    </div>

                </main>

            </div>
        );
    }


    /* =========================================
       ERROR
    ========================================= */

    if (error) {

        return (

            <div className="applications-page">

                <CommonStudentSidebar />


                <main className="applications-main">

                    <div className="applications-content">

                        <div className="no-applications">

                            <h3>
                                {error}
                            </h3>


                            <Link to="/login">
                                Go to Login
                            </Link>

                        </div>

                    </div>

                </main>

            </div>
        );
    }


    /* =========================================
       MAIN PAGE
    ========================================= */

    return (

        <div className="applications-page">


            {/* =================================
                COMMON STUDENT SIDEBAR
            ================================= */}

            <CommonStudentSidebar />


            {/* =================================
                MAIN AREA
            ================================= */}

            <main className="applications-main">


                {/* =================================
                    TOP BAR
                ================================= */}

                <header className="applications-topbar">


                    <div className="applications-mobile-menu">
                        ☰
                    </div>


                    <div className="applications-search">

                        <span>
                            🔍
                        </span>


                        <input
                            type="text"
                            placeholder="Search jobs, companies..."
                        />

                    </div>


                    <div className="applications-top-right">


                        <button
                            type="button"
                            className="applications-notification"
                        >

                            🔔

                            <span></span>

                        </button>


                        <div className="applications-profile">


                            <div className="applications-avatar">

                                {(
                                    localStorage.getItem(
                                        "fullName"
                                    ) || "Student"
                                ).charAt(0).toUpperCase()}

                            </div>


                            <div>

                                <strong>

                                    {localStorage.getItem(
                                        "fullName"
                                    ) || "Student"}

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

                <div className="applications-content">


                    {/* =================================
                        TITLE
                    ================================= */}

                    <section className="applications-title">


                        <div>

                            <span>
                                CAREER TRACKER
                            </span>


                            <h1>
                                My Applications
                            </h1>


                            <p>
                                Track and manage all your job
                                applications in one place.
                            </p>

                        </div>


                        <Link
                            to="/student/jobs"
                            className="browse-jobs-btn"
                        >

                            + Find More Jobs

                        </Link>

                    </section>


                    {/* =================================
                        STAT CARDS
                    ================================= */}

                    <section className="application-stats">


                        {/* TOTAL */}

                        <div className="application-stat-card">

                            <div className="stat-icon purple">
                                📄
                            </div>


                            <div>

                                <span>
                                    TOTAL APPLICATIONS
                                </span>


                                <strong>
                                    {applications.length}
                                </strong>

                            </div>

                        </div>


                        {/* UNDER REVIEW */}

                        <div className="application-stat-card">

                            <div className="stat-icon blue">
                                🕒
                            </div>


                            <div>

                                <span>
                                    UNDER REVIEW
                                </span>


                                <strong>

                                    {
                                        applications.filter(
                                            (app) =>
                                                app.status ===
                                                "UNDER_REVIEW"
                                        ).length
                                    }

                                </strong>

                            </div>

                        </div>


                        {/* SHORTLISTED */}

                        <div className="application-stat-card">

                            <div className="stat-icon green">
                                ✓
                            </div>


                            <div>

                                <span>
                                    SHORTLISTED
                                </span>


                                <strong>

                                    {
                                        applications.filter(
                                            (app) =>
                                                app.status ===
                                                "SHORTLISTED"
                                        ).length
                                    }

                                </strong>

                            </div>

                        </div>


                        {/* SUCCESS RATE */}

                        <div className="application-stat-card">

                            <div className="stat-icon pink">
                                ✦
                            </div>


                            <div>

                                <span>
                                    SUCCESS RATE
                                </span>


                                <strong>
                                    25%
                                </strong>

                            </div>

                        </div>

                    </section>


                    {/* =================================
                        FILTERS
                    ================================= */}

                    <section className="applications-toolbar">


                        <div className="application-tabs">

                            {[
                                "All",
                                "Applied",
                                "Under Review",
                                "Shortlisted",
                                "Rejected"
                            ].map((filter) => (

                                <button
                                    type="button"
                                    key={filter}
                                    className={
                                        activeFilter === filter
                                            ? "active"
                                            : ""
                                    }
                                    onClick={() =>
                                        setActiveFilter(filter)
                                    }
                                >

                                    {filter}

                                </button>

                            ))}

                        </div>


                        <select className="applications-sort">

                            <option>
                                Recently Applied
                            </option>

                            <option>
                                Oldest First
                            </option>

                            <option>
                                Company Name
                            </option>

                        </select>

                    </section>


                    {/* =================================
                        APPLICATION LIST
                    ================================= */}

                    <section className="applications-list">


                        {filteredApplications.length > 0 ? (

                            filteredApplications.map(
                                (application) => (

                                    <article
                                        className="application-card"
                                        key={
                                            application.applicationId
                                        }
                                    >


                                        {/* COMPANY LOGO */}

                                        <div className="application-company-logo">

                                            {application.logo || "C"}

                                        </div>


                                        {/* JOB INFORMATION */}

                                        <div className="application-job-info">


                                            <span>
                                                {application.companyName}
                                            </span>


                                            <h3>
                                                {application.jobTitle}
                                            </h3>


                                            <div className="application-meta">


                                                <small>
                                                    📍{" "}
                                                    {application.city},{" "}
                                                    {application.state}
                                                </small>


                                                <small>
                                                    💼{" "}
                                                    {application.employmentType}
                                                </small>


                                                <small>
                                                    💰 ₹
                                                    {
                                                        application.minimumSalary
                                                    }
                                                    {" - ₹"}
                                                    {
                                                        application.maximumSalary
                                                    }
                                                </small>

                                            </div>

                                        </div>


                                        {/* STATUS AREA */}

                                        <div className="application-status-area">


                                            {/* STATUS BADGE */}

                                            <span
                                                className={`application-status ${getStatusClass(
                                                    application.status
                                                )}`}
                                            >

                                                {
                                                    application.status
                                                }

                                            </span>


                                            {/* APPLICATION DATE */}

                                            <small>

                                                Applied on{" "}

                                                {new Date(
                                                    application.applicationDate
                                                ).toLocaleDateString(
                                                    "en-GB"
                                                )}

                                            </small>


                                            {/* =================================
                                                STATUS TRACKER
                                            ================================= */}

                                            {application.status ===
                                            "REJECTED" ? (


                                                /* REJECTED */

                                                <div className="application-status-tracker rejected-tracker">


                                                    <div className="status-step active">

                                                        <span>
                                                            ✓
                                                        </span>

                                                        <small>
                                                            Applied
                                                        </small>

                                                    </div>


                                                    <div className="status-line active"></div>


                                                    <div className="status-step active">

                                                        <span>
                                                            ✓
                                                        </span>

                                                        <small>
                                                            Under Review
                                                        </small>

                                                    </div>


                                                    <div className="status-line rejected-line"></div>


                                                    <div className="status-step rejected active">

                                                        <span>
                                                            ✕
                                                        </span>

                                                        <small>
                                                            Rejected
                                                        </small>

                                                    </div>

                                                </div>


                                            ) : (


                                                /* NORMAL TRACKER */

                                                <div className="application-status-tracker">


                                                    {/* APPLIED */}

                                                    <div className="status-step active">

                                                        <span>
                                                            ✓
                                                        </span>

                                                        <small>
                                                            Applied
                                                        </small>

                                                    </div>


                                                    <div
                                                        className={`status-line ${
                                                            [
                                                                "UNDER_REVIEW",
                                                                "SHORTLISTED",
                                                                "SELECTED"
                                                            ].includes(
                                                                application.status
                                                            )
                                                                ? "active"
                                                                : ""
                                                        }`}
                                                    ></div>


                                                    {/* UNDER REVIEW */}

                                                    <div
                                                        className={`status-step ${
                                                            [
                                                                "UNDER_REVIEW",
                                                                "SHORTLISTED",
                                                                "SELECTED"
                                                            ].includes(
                                                                application.status
                                                            )
                                                                ? "active"
                                                                : ""
                                                        }`}
                                                    >

                                                        <span>
                                                            2
                                                        </span>

                                                        <small>
                                                            Under Review
                                                        </small>

                                                    </div>


                                                    <div
                                                        className={`status-line ${
                                                            [
                                                                "SHORTLISTED",
                                                                "SELECTED"
                                                            ].includes(
                                                                application.status
                                                            )
                                                                ? "active"
                                                                : ""
                                                        }`}
                                                    ></div>


                                                    {/* SHORTLISTED */}

                                                    <div
                                                        className={`status-step ${
                                                            [
                                                                "SHORTLISTED",
                                                                "SELECTED"
                                                            ].includes(
                                                                application.status
                                                            )
                                                                ? "active"
                                                                : ""
                                                        }`}
                                                    >

                                                        <span>
                                                            3
                                                        </span>

                                                        <small>
                                                            Shortlisted
                                                        </small>

                                                    </div>


                                                    <div
                                                        className={`status-line ${
                                                            application.status ===
                                                            "SELECTED"
                                                                ? "active"
                                                                : ""
                                                        }`}
                                                    ></div>


                                                    {/* SELECTED */}

                                                    <div
                                                        className={`status-step ${
                                                            application.status ===
                                                            "SELECTED"
                                                                ? "active"
                                                                : ""
                                                        }`}
                                                    >

                                                        <span>
                                                            4
                                                        </span>

                                                        <small>
                                                            Selected
                                                        </small>

                                                    </div>

                                                </div>

                                            )}

                                        </div>


                                        {/* VIEW JOB */}

                                        <Link
                                            to={`/jobs/${application.jobId}`}
                                            className="application-view-btn"
                                        >

                                            View Job →

                                        </Link>

                                    </article>

                                )

                            )

                        ) : (


                            /* NO APPLICATIONS */

                            <div className="no-applications">

                                <div>
                                    📄
                                </div>


                                <h3>
                                    No applications found
                                </h3>


                                <p>
                                    You don't have any applications
                                    in this category.
                                </p>


                                <Link to="/student/jobs">
                                    Find Jobs
                                </Link>

                            </div>

                        )}

                    </section>

                </div>

            </main>

        </div>
    );
}


export default MyApplications;