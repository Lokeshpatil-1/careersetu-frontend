import { useEffect, useState } from "react";
import axios from "axios";

import "./../styles/CompanyApplications.css";

function CompanyApplications() {

    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Filter
    const [selectedFilter, setSelectedFilter] = useState("ALL");

    // Temporary testing user
    // Later we will connect this with actual company login
    const userId = localStorage.getItem("userId");
    console.log("LOGGED IN USER ID:", userId);

    /* =========================================
       FETCH COMPANY APPLICATIONS
    ========================================= */

    useEffect(() => {

        const fetchApplications = async () => {

            if (!userId) {
                setError("User not logged in.");
                setLoading(false);
                return;
            }

            try {

                /* =========================================
                   STEP 1: GET COMPANY ID FROM USER ID
                ========================================= */

                const companyResponse = await axios.get(
                    `http://localhost:8085/company/user/${userId}`
                );

                console.log(
                    "Company ID Response:",
                    companyResponse.data
                );

                const companyId = companyResponse.data.data;


                if (!companyId) {
                    setError("Company not found.");
                    setLoading(false);
                    return;
                }


                /* =========================================
                   STEP 2: GET COMPANY APPLICATIONS
                ========================================= */

                const applicationResponse = await axios.get(
                    `http://localhost:8085/applications/company/${companyId}`
                );

                console.log(
                    "Company Applications Response:",
                    applicationResponse.data
                );

                setApplications(
                    applicationResponse.data.data || []
                );

                setLoading(false);

            } catch (error) {

                console.error(
                    "Company Applications Error:",
                    error
                );

                setError(
                    error.response?.data?.message ||
                    "Unable to load company applications."
                );

                setLoading(false);
            }
        };


        fetchApplications();

    }, [userId]);


    /* =========================================
       UPDATE APPLICATION STATUS
    ========================================= */

   const updateStatus = async (applicationId, newStatus) => {

    try {

        const token = localStorage.getItem("token");

        const response = await axios.put(
            `http://localhost:8085/applications/${applicationId}/status`,
            {
                status: newStatus
            },
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        console.log(
            "Status Update Response:",
            response.data
        );

        // Update UI immediately
        setApplications((previousApplications) =>
            previousApplications.map((application) =>
                application.applicationId === applicationId
                    ? {
                        ...application,
                        status: newStatus
                    }
                    : application
            )
        );

    } catch (error) {

        console.error(
            "Status Update Error:",
            error
        );

        alert(
            error.response?.data?.message ||
            "Unable to update application status."
        );
    }
};


    /* =========================================
       STATUS CLASS
    ========================================= */

    const getStatusClass = (status) => {

        if (status === "SHORTLISTED") {
            return "shortlisted";
        }

        if (status === "UNDER_REVIEW") {
            return "under-review";
        }

        if (status === "REJECTED") {
            return "rejected";
        }

        if (status === "SELECTED") {
            return "selected";
        }

        return "applied";
    };


    /* =========================================
       FILTER APPLICATIONS
    ========================================= */

    const filteredApplications =
        selectedFilter === "ALL"
            ? applications
            : applications.filter(
                (application) =>
                    application.status === selectedFilter
            );


    /* =========================================
       LOADING
    ========================================= */

    if (loading) {

        return (
            <div className="company-applications-page">

                <div className="company-applications-loading">
                    Loading applications...
                </div>

            </div>
        );
    }


    /* =========================================
       ERROR
    ========================================= */

    if (error) {

        return (
            <div className="company-applications-page">

                <div className="company-applications-error">
                    {error}
                </div>

            </div>
        );
    }


    return (

        <div className="company-applications-page">


            {/* =========================================
                HEADER
            ========================================= */}

            <div className="company-applications-header">

                <div>

                    <span>
                        RECRUITER PANEL
                    </span>

                    <h1>
                        Applications
                    </h1>

                    <p>
                        Manage and review applications
                        received for your jobs.
                    </p>

                </div>


                <div className="company-applications-count">

                    <strong>
                        {applications.length}
                    </strong>

                    <small>
                        Total Applications
                    </small>

                </div>

            </div>


            {/* =========================================
                APPLICATION STATISTICS
            ========================================= */}

            <div className="company-application-stats">


                {/* TOTAL */}

                <div className="company-stat-card">

                    <span>📄</span>

                    <small>
                        Total Applications
                    </small>

                    <strong>
                        {applications.length}
                    </strong>

                </div>


                {/* UNDER REVIEW */}

                <div className="company-stat-card">

                    <span>⏳</span>

                    <small>
                        Under Review
                    </small>

                    <strong>
                        {
                            applications.filter(
                                (app) =>
                                    app.status === "UNDER_REVIEW"
                            ).length
                        }
                    </strong>

                </div>


                {/* SHORTLISTED */}

                <div className="company-stat-card">

                    <span>✓</span>

                    <small>
                        Shortlisted
                    </small>

                    <strong>
                        {
                            applications.filter(
                                (app) =>
                                    app.status === "SHORTLISTED"
                            ).length
                        }
                    </strong>

                </div>


                {/* SELECTED */}

                <div className="company-stat-card">

                    <span>⭐</span>

                    <small>
                        Selected
                    </small>

                    <strong>
                        {
                            applications.filter(
                                (app) =>
                                    app.status === "SELECTED"
                            ).length
                        }
                    </strong>

                </div>


                {/* REJECTED */}

                <div className="company-stat-card">

                    <span>✕</span>

                    <small>
                        Rejected
                    </small>

                    <strong>
                        {
                            applications.filter(
                                (app) =>
                                    app.status === "REJECTED"
                            ).length
                        }
                    </strong>

                </div>

            </div>


            {/* =========================================
                FILTER BUTTONS
            ========================================= */}

            <div className="company-application-filters">

                {[
                    ["ALL", "All"],
                    ["APPLIED", "Applied"],
                    ["UNDER_REVIEW", "Under Review"],
                    ["SHORTLISTED", "Shortlisted"],
                    ["SELECTED", "Selected"],
                    ["REJECTED", "Rejected"]
                ].map(([value, label]) => (

                    <button
                        key={value}
                        className={
                            selectedFilter === value
                                ? "active"
                                : ""
                        }
                        onClick={() =>
                            setSelectedFilter(value)
                        }
                    >
                        {label}
                    </button>

                ))}

            </div>


            {/* =========================================
                APPLICATION LIST
            ========================================= */}

            <div className="company-applications-list">

                {filteredApplications.length > 0 ? (

                    filteredApplications.map(
                        (application) => (

                            <div
                                className="company-application-card"
                                key={application.applicationId}
                            >


                                {/* =================================
                                    STUDENT
                                ================================= */}

                                <div className="company-applicant-info">

                                    <div className="company-applicant-avatar">

                                        {
                                            application.studentName
                                                ? application.studentName.charAt(0)
                                                : "S"
                                        }

                                    </div>


                                    <div>

                                        <h3>
                                            {application.studentName}
                                        </h3>

                                        <p>
                                            Applied for{" "}

                                            <strong>
                                                {application.jobTitle}
                                            </strong>
                                        </p>

                                    </div>

                                </div>


                                {/* =================================
                                    APPLICATION META
                                ================================= */}

                                <div className="company-application-meta">

                                    <span>
                                        Application ID: #
                                        {application.applicationId}
                                    </span>

                                    <span>
                                        Applied on:{" "}

                                        {new Date(
                                            application.applicationDate
                                        ).toLocaleDateString("en-GB")}

                                    </span>

                                </div>


                                {/* =================================
                                    STATUS
                                ================================= */}

                                <div className="company-application-status">

                                    <span
                                        className={`company-status ${getStatusClass(
                                            application.status
                                        )}`}
                                    >
                                        {application.status}
                                    </span>


                                    {/* STATUS DROPDOWN */}

                                    <select
                                        value={
                                            application.status ||
                                            "APPLIED"
                                        }
                                        onChange={(event) =>
                                            updateStatus(
                                                application.applicationId,
                                                event.target.value
                                            )
                                        }
                                    >

                                        <option value="APPLIED">
                                            Applied
                                        </option>

                                        <option value="UNDER_REVIEW">
                                            Under Review
                                        </option>

                                        <option value="SHORTLISTED">
                                            Shortlisted
                                        </option>

                                        <option value="SELECTED">
                                            Selected
                                        </option>

                                        <option value="REJECTED">
                                            Rejected
                                        </option>

                                    </select>

                                </div>

                            </div>

                        )
                    )

                ) : (

                    <div className="company-no-applications">

                        <div>
                            📄
                        </div>

                        <h3>
                            No Applications
                        </h3>

                        <p>
                            No applications found for this filter.
                        </p>

                    </div>

                )}

            </div>

        </div>
    );
}

export default CompanyApplications;