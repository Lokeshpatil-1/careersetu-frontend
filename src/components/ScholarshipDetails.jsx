import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import "./../styles/ScholarshipDetails.css";

function ScholarshipDetails() {

    const { id } = useParams();

    const [scholarship, setScholarship] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");


    /* =========================================
       FETCH SCHOLARSHIP DETAILS
    ========================================= */

    useEffect(() => {

        fetch(`http://localhost:8085/scholarships/${id}`)

            .then((response) => {

                if (!response.ok) {
                    throw new Error(
                        "Failed to fetch scholarship details"
                    );
                }

                return response.json();
            })

            .then((result) => {

                if (result.success && result.data) {

                    setScholarship(result.data);

                } else {

                    setError(
                        "Scholarship details not found"
                    );

                }

            })

            .catch((err) => {

                console.error(
                    "Scholarship Details API Error:",
                    err
                );

                setError(
                    "Unable to connect to scholarship server"
                );

            })

            .finally(() => {

                setLoading(false);

            });

    }, [id]);


    /* =========================================
       LOADING
    ========================================= */

    if (loading) {

        return (
            <div className="scholarship-details-page">
                <div className="scholarship-details-container">
                    <p>Loading scholarship details...</p>
                </div>
            </div>
        );

    }


    /* =========================================
       ERROR
    ========================================= */

    if (error) {

        return (
            <div className="scholarship-details-page">
                <div className="scholarship-details-container">

                    <h2>{error}</h2>

                    <Link to="/scholarships">
                        ← Back to Scholarships
                    </Link>

                </div>
            </div>
        );

    }


    return (

        <div className="scholarship-details-page">

            <div className="scholarship-details-container">


                {/* =====================================
                    BACK
                ===================================== */}

                <Link
                    to="/scholarships"
                    className="scholarship-back-link"
                >
                    ← Back to Scholarships
                </Link>


                {/* =====================================
                    HEADER
                ===================================== */}

                <div className="scholarship-details-header">


                    <div className="scholarship-details-logo">
                        {scholarship.logo}
                    </div>


                    <div>

                        <span className="scholarship-details-provider">
                            {scholarship.provider}
                        </span>

                        <h1>
                            {scholarship.title}
                        </h1>

                        <span className="scholarship-details-category">
                            {scholarship.category}
                        </span>

                    </div>


                </div>


                {/* =====================================
                    BASIC INFORMATION
                ===================================== */}

                <div className="scholarship-details-grid">


                    <div className="scholarship-detail-box">

                        <small>
                            AWARD
                        </small>

                        <strong>
                            {scholarship.amount}
                        </strong>

                    </div>


                    <div className="scholarship-detail-box">

                        <small>
                            LEVEL
                        </small>

                        <strong>
                            {scholarship.level}
                        </strong>

                    </div>


                    <div className="scholarship-detail-box">

                        <small>
                            DEADLINE
                        </small>

                        <strong>
                            {scholarship.deadline}
                        </strong>

                    </div>


                    <div className="scholarship-detail-box">

                        <small>
                            STATUS
                        </small>

                        <strong>
                            {scholarship.status}
                        </strong>

                    </div>


                </div>


                {/* =====================================
                    ELIGIBILITY
                ===================================== */}

                <section className="scholarship-details-section">

                    <h2>
                        Eligibility
                    </h2>

                    <p>
                        {scholarship.eligibility}
                    </p>

                </section>


                {/* =====================================
                    OFFICIAL WEBSITE
                ===================================== */}

                <section className="scholarship-details-section">

                    <h2>
                        Official Website
                    </h2>

                    <p>
                        Visit the official scholarship website
                        for complete eligibility, application
                        and scheme information.
                    </p>


                    {scholarship.officialUrl && (

                        <a
                            href={scholarship.officialUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="official-scholarship-button"
                        >
                            Visit Official Website →
                        </a>

                    )}

                </section>


            </div>

        </div>

    );
}

export default ScholarshipDetails;