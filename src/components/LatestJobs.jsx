import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import JobCard from "./JobCard";
import "./../styles/LatestJobs.css";


function LatestJobs() {

    const navigate = useNavigate();

    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");


    /* =========================================
       LOAD LATEST JOBS
    ========================================= */

    useEffect(() => {

        axios
            .get("http://localhost:8085/jobs")

            .then((response) => {

                console.log(
                    "Jobs API Response:",
                    response.data
                );


                setJobs(
                    response.data.data || []
                );


                setLoading(false);

            })

            .catch((error) => {

                console.error(
                    "Jobs API Error:",
                    error
                );


                setError(
                    "Unable to load jobs."
                );


                setLoading(false);

            });

    }, []);


    /* =========================================
       LOADING
    ========================================= */

    if (loading) {

        return (

            <section
                className="latest-jobs"
                id="latest-jobs"
            >

                <div className="section-heading">

                    <span className="section-badge">
                        💼 Career Opportunities
                    </span>


                    <h2>
                        Latest Job Opportunities
                    </h2>


                    <p>
                        Loading latest jobs...
                    </p>

                </div>

            </section>
        );
    }


    /* =========================================
       ERROR
    ========================================= */

    if (error) {

        return (

            <section
                className="latest-jobs"
                id="latest-jobs"
            >

                <div className="section-heading">

                    <span className="section-badge">
                        💼 Career Opportunities
                    </span>


                    <h2>
                        Latest Job Opportunities
                    </h2>


                    <p className="job-error">
                        {error}
                    </p>

                </div>

            </section>
        );
    }


    /* =========================================
       MAIN
    ========================================= */

    return (

        <section
            className="latest-jobs"
            id="latest-jobs"
        >


            {/* =========================================
                SECTION HEADING
            ========================================= */}

            <div className="section-heading">

                <span className="section-badge">
                    💼 Career Opportunities
                </span>


                <h2>
                    Latest Job Opportunities
                </h2>


                <p>
                    Find your next opportunity from the latest
                    jobs posted by leading companies.
                </p>

            </div>


            {/* =========================================
                JOB LIST
            ========================================= */}

            <div className="job-list">


                {jobs.length > 0 ? (

                    jobs.map((job) => (

                        <JobCard

                            key={job.jobId}

                            jobId={job.jobId}

                            title={job.jobTitle}

                            company={job.companyName}

                            location={`${job.city}, ${job.state}`}

                            salary={
                                `₹${job.minimumSalary} - ₹${job.maximumSalary}`
                            }

                            type={job.employmentType}

                            experience={
                                job.experienceRequired
                            }

                            skills={
                                job.skillsRequired
                                    ? job.skillsRequired
                                        .split(",")
                                        .map(
                                            skill =>
                                                skill.trim()
                                        )
                                    : []
                            }

                        />

                    ))

                ) : (

                    <p className="no-jobs">
                        No jobs available right now.
                    </p>

                )}

            </div>


            {/* =========================================
                VIEW ALL JOBS
            ========================================= */}

            <button
                type="button"
                className="view-all-jobs"
                onClick={() =>
                    navigate("/jobs")
                }
            >

                View All Jobs →

            </button>


        </section>
    );
}


export default LatestJobs;  