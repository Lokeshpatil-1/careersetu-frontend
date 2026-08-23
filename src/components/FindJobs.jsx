import { useState } from "react";
import { Link } from "react-router-dom";

import "./../styles/FindJobs.css";


function FindJobs() {

    const [search, setSearch] = useState("");
    const [location, setLocation] = useState("");
    const [jobType, setJobType] = useState("All");
    const [sortBy, setSortBy] = useState("Latest");


    /* =========================================
       PUBLIC JOB DATA
    ========================================= */

    const jobs = [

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
            posted: "2 days ago"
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
            posted: "3 days ago"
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
            posted: "5 days ago"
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
            posted: "1 day ago"
        },

        {
            id: 5,
            company: "BrightPath Technologies",
            title: "Junior Software Developer",
            location: "Nashik, Maharashtra",
            salary: "₹3L - ₹5L",
            experience: "Fresher",
            type: "Full Time",
            category: "IT & Software",
            logo: "B",
            posted: "6 days ago"
        },

        {
            id: 6,
            company: "CloudMatrix",
            title: "Backend Java Developer",
            location: "Noida, Uttar Pradesh",
            salary: "₹6L - ₹9L",
            experience: "1-3 Years",
            type: "Full Time",
            category: "IT & Software",
            logo: "C",
            posted: "1 week ago"
        }

    ];


    /* =========================================
       FILTER JOBS
    ========================================= */

    const filteredJobs = jobs.filter((job) => {

        const matchesSearch =
            job.title
                .toLowerCase()
                .includes(search.toLowerCase()) ||

            job.company
                .toLowerCase()
                .includes(search.toLowerCase()) ||

            job.category
                .toLowerCase()
                .includes(search.toLowerCase());


        const matchesLocation =
            job.location
                .toLowerCase()
                .includes(location.toLowerCase());


        const matchesType =
            jobType === "All" ||
            job.type === jobType;


        return (
            matchesSearch &&
            matchesLocation &&
            matchesType
        );

    });


    /* =========================================
       CLEAR FILTERS
    ========================================= */

    const clearFilters = () => {

        setSearch("");
        setLocation("");
        setJobType("All");

    };


    return (

        <div className="find-jobs-page">


            {/* =========================================
                PUBLIC JOBS MAIN AREA

                NO STUDENT SIDEBAR HERE
            ========================================= */}

            <main className="find-main">


                {/* =========================================
                    PAGE HEADER
                ========================================= */}

                <section className="find-page-title">

                    <div>

                        <span>
                            CAREER OPPORTUNITIES
                        </span>


                        <h1>
                            Find your next
                            <br />
                            <span>
                                opportunity.
                            </span>
                        </h1>


                        <p>
                            Discover jobs that match your skills,
                            experience and career goals.
                        </p>

                    </div>

                </section>


                {/* =========================================
                    SEARCH AREA
                ========================================= */}

                <section className="find-search-panel">


                    <div className="find-search-field">

                        <span>
                            🔍
                        </span>


                        <div>

                            <small>
                                SEARCH
                            </small>


                            <input
                                type="text"
                                placeholder="Job title, skills or company"
                                value={search}
                                onChange={(e) =>
                                    setSearch(e.target.value)
                                }
                            />

                        </div>

                    </div>


                    <div className="find-search-divider"></div>


                    <div className="find-search-field">

                        <span>
                            📍
                        </span>


                        <div>

                            <small>
                                LOCATION
                            </small>


                            <input
                                type="text"
                                placeholder="City or state"
                                value={location}
                                onChange={(e) =>
                                    setLocation(e.target.value)
                                }
                            />

                        </div>

                    </div>


                    <button
                        type="button"
                        className="find-search-btn"
                    >
                        Search Jobs
                    </button>

                </section>


                {/* =========================================
                    JOB AREA
                ========================================= */}

                <div className="find-job-layout">


                    {/* =========================================
                        FILTERS
                    ========================================= */}

                    <aside className="find-filters">


                        <div className="find-filter-header">

                            <h3>
                                Filters
                            </h3>


                            <button
                                type="button"
                                onClick={clearFilters}
                            >
                                Clear All
                            </button>

                        </div>


                        {/* JOB TYPE */}

                        <div className="find-filter-group">

                            <h4>
                                Job Type
                            </h4>


                            {[
                                "All",
                                "Full Time",
                                "Part Time",
                                "Internship"
                            ].map((type) => (

                                <label
                                    key={type}
                                    className="find-radio"
                                >

                                    <input
                                        type="radio"
                                        name="jobType"
                                        checked={
                                            jobType === type
                                        }
                                        onChange={() =>
                                            setJobType(type)
                                        }
                                    />

                                    <span>
                                        {type}
                                    </span>

                                </label>

                            ))}

                        </div>


                        {/* EXPERIENCE */}

                        <div className="find-filter-group">

                            <h4>
                                Experience
                            </h4>


                            <label className="find-check">

                                <input
                                    type="checkbox"
                                />

                                <span>
                                    Fresher
                                </span>

                            </label>


                            <label className="find-check">

                                <input
                                    type="checkbox"
                                />

                                <span>
                                    0-2 Years
                                </span>

                            </label>


                            <label className="find-check">

                                <input
                                    type="checkbox"
                                />

                                <span>
                                    2-5 Years
                                </span>

                            </label>


                            <label className="find-check">

                                <input
                                    type="checkbox"
                                />

                                <span>
                                    5+ Years
                                </span>

                            </label>

                        </div>


                        {/* CATEGORY */}

                        <div className="find-filter-group">

                            <h4>
                                Category
                            </h4>


                            <label className="find-check">

                                <input
                                    type="checkbox"
                                />

                                <span>
                                    IT & Software
                                </span>

                            </label>


                            <label className="find-check">

                                <input
                                    type="checkbox"
                                />

                                <span>
                                    Finance
                                </span>

                            </label>


                            <label className="find-check">

                                <input
                                    type="checkbox"
                                />

                                <span>
                                    Marketing
                                </span>

                            </label>


                            <label className="find-check">

                                <input
                                    type="checkbox"
                                />

                                <span>
                                    Healthcare
                                </span>

                            </label>

                        </div>


                        {/* SALARY */}

                        <div className="find-filter-group">

                            <h4>
                                Salary Range
                            </h4>


                            <div className="find-salary-inputs">

                                <input
                                    type="number"
                                    placeholder="Min ₹"
                                />


                                <span>
                                    -
                                </span>


                                <input
                                    type="number"
                                    placeholder="Max ₹"
                                />

                            </div>

                        </div>

                    </aside>


                    {/* =========================================
                        JOB RESULTS
                    ========================================= */}

                    <section className="find-results">


                        <div className="find-results-header">


                            <div>

                                <span>
                                    JOB SEARCH
                                </span>


                                <h2>
                                    {filteredJobs.length}
                                    {" "}
                                    Jobs Found
                                </h2>

                            </div>


                            <div className="find-sort">

                                <label>
                                    Sort by
                                </label>


                                <select
                                    value={sortBy}
                                    onChange={(e) =>
                                        setSortBy(e.target.value)
                                    }
                                >

                                    <option>
                                        Latest
                                    </option>

                                    <option>
                                        Salary: High to Low
                                    </option>

                                    <option>
                                        Salary: Low to High
                                    </option>

                                </select>

                            </div>

                        </div>


                        {/* JOB CARDS */}

                        <div className="find-job-list">


                            {filteredJobs.length > 0 ? (

                                filteredJobs.map((job) => (

                                    <article
                                        className="find-job-card"
                                        key={job.id}
                                    >


                                        <div className="find-company-logo">
                                            {job.logo}
                                        </div>


                                        <div className="find-job-info">


                                            <div className="find-job-title-row">

                                                <div>

                                                    <span className="find-company-name">
                                                        {job.company}
                                                    </span>


                                                    <h3>
                                                        {job.title}
                                                    </h3>

                                                </div>


                                                <button
                                                    type="button"
                                                    className="find-save-btn"
                                                >
                                                    ♡
                                                </button>

                                            </div>


                                            <div className="find-job-details">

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


                                            <div className="find-job-bottom">

                                                <div className="find-job-tags">

                                                    <span>
                                                        {job.type}
                                                    </span>


                                                    <span>
                                                        {job.category}
                                                    </span>

                                                </div>


                                                <small>
                                                    {job.posted}
                                                </small>

                                            </div>

                                        </div>


                                        <Link
                                            to={`/jobs/${job.id}`}
                                            className="find-view-btn"
                                        >
                                            View Details →
                                        </Link>


                                    </article>

                                ))

                            ) : (

                                <div className="find-no-jobs">

                                    <div>
                                        🔍
                                    </div>


                                    <h3>
                                        No jobs found
                                    </h3>


                                    <p>
                                        Try changing your search
                                        or filters.
                                    </p>

                                </div>

                            )}

                        </div>

                    </section>

                </div>

            </main>

        </div>
    );
}


export default FindJobs;