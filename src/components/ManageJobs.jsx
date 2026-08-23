import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./../styles/ManageJobs.css";

function ManageJobs() {

    const navigate = useNavigate();

    const [jobs, setJobs] = useState([]);

    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("ALL");
    const [jobTypeFilter, setJobTypeFilter] = useState("ALL");

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");


    /* =========================================
       FETCH JOBS
    ========================================= */

    useEffect(() => {

        const fetchJobs = async () => {

            try {

                const token = localStorage.getItem("token");
                const role = localStorage.getItem("role");

                if (!token || role !== "ADMIN") {
                    navigate("/login");
                    return;
                }

                const response = await axios.get(
                    "http://localhost:8085/admin/jobs",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                console.log(
                    "Admin Jobs Response:",
                    response.data
                );

                setJobs(response.data);

            } catch (error) {

                console.error(
                    "Manage Jobs Error:",
                    error
                );

                if (
                    error.response?.status === 401 ||
                    error.response?.status === 403
                ) {

                    localStorage.removeItem("token");
                    localStorage.removeItem("userId");
                    localStorage.removeItem("role");

                    navigate("/login");

                    return;
                }

                setError(
                    error.response?.data?.message ||
                    "Unable to load jobs."
                );

            } finally {

                setLoading(false);
            }
        };

        fetchJobs();

    }, [navigate]);


    /* =========================================
       FILTER JOBS
    ========================================= */

    const filteredJobs = useMemo(() => {

        return jobs.filter((job) => {

            const searchText = search
                .toLowerCase()
                .trim();


            const title = String(
                job.jobTitle || ""
            ).toLowerCase();

            const company = String(
                job.companyName || ""
            ).toLowerCase();

            const city = String(
                job.city || ""
            ).toLowerCase();

            const state = String(
                job.state || ""
            ).toLowerCase();


            const status = String(
                job.status || ""
            ).toUpperCase();

            const jobType = String(
                job.jobType || ""
            ).toUpperCase();


            const matchesSearch =
                !searchText ||
                title.includes(searchText) ||
                company.includes(searchText) ||
                city.includes(searchText) ||
                state.includes(searchText);


            const matchesStatus =
                statusFilter === "ALL" ||
                status === statusFilter;


            const matchesJobType =
                jobTypeFilter === "ALL" ||
                jobType === jobTypeFilter;


            return (
                matchesSearch &&
                matchesStatus &&
                matchesJobType
            );

        });

    }, [
        jobs,
        search,
        statusFilter,
        jobTypeFilter
    ]);


    /* =========================================
       CLEAR FILTERS
    ========================================= */

    const clearFilters = () => {

        setSearch("");
        setStatusFilter("ALL");
        setJobTypeFilter("ALL");
    };


    /* =========================================
       SALARY
    ========================================= */

    const formatSalary = (
        minimum,
        maximum
    ) => {

        if (!minimum && !maximum) {
            return "Not disclosed";
        }

        if (minimum && maximum) {
            return `₹${minimum} - ₹${maximum}`;
        }

        if (minimum) {
            return `₹${minimum}+`;
        }

        return `Up to ₹${maximum}`;
    };


    /* =========================================
       LOADING
    ========================================= */

    if (loading) {

        return (
            <div className="manage-jobs-loading">
                Loading Jobs...
            </div>
        );
    }


    /* =========================================
       ERROR
    ========================================= */

    if (error) {

        return (
            <div className="manage-jobs-error">
                {error}
            </div>
        );
    }


    return (

        <div className="manage-jobs">


            {/* =====================================
                HEADER
            ===================================== */}

            <div className="manage-jobs-header">

                <div>

                    <span className="jobs-badge">
                        ADMIN PANEL
                    </span>

                    <h1>
                        Manage Jobs 💼
                    </h1>

                    <p>
                        View and manage all jobs posted
                        on CareerSetu.
                    </p>

                </div>


                <button
                    className="back-dashboard-btn"
                    onClick={() =>
                        navigate("/admin-dashboard")
                    }
                >
                    ← Dashboard
                </button>

            </div>


            {/* =====================================
                SUMMARY
            ===================================== */}

            <div className="jobs-summary">

                <div>

                    <span>
                        💼
                    </span>

                    <div>

                        <small>
                            TOTAL JOBS
                        </small>

                        <strong>
                            {jobs.length}
                        </strong>

                    </div>

                </div>

            </div>


            {/* =====================================
                TABLE CARD
            ===================================== */}

            <div className="jobs-table-card">


                {/* TABLE HEADER */}

                <div className="table-header">

                    <div>

                        <h2>
                            All Jobs
                        </h2>

                        <p>
                            Jobs posted by registered
                            companies
                        </p>

                    </div>

                </div>


                {/* =================================
                    FILTER BAR
                ================================= */}

                <div className="jobs-filter-bar">


                    {/* SEARCH */}

                    <div className="jobs-search">

                        <span>
                            🔍
                        </span>

                        <input
                            type="text"
                            placeholder="Search job, company or location..."
                            value={search}
                            onChange={(e) =>
                                setSearch(e.target.value)
                            }
                        />

                    </div>


                    {/* STATUS */}

                    <select
                        value={statusFilter}
                        onChange={(e) =>
                            setStatusFilter(e.target.value)
                        }
                    >

                        <option value="ALL">
                            All Status
                        </option>

                        <option value="OPEN">
                            Open
                        </option>

                        <option value="CLOSED">
                            Closed
                        </option>

                        <option value="PENDING">
                            Pending
                        </option>

                    </select>


                    {/* JOB TYPE */}

                    <select
                        value={jobTypeFilter}
                        onChange={(e) =>
                            setJobTypeFilter(e.target.value)
                        }
                    >

                        <option value="ALL">
                            All Job Types
                        </option>

                        <option value="FULL_TIME">
                            Full Time
                        </option>

                        <option value="PART_TIME">
                            Part Time
                        </option>

                        <option value="INTERNSHIP">
                            Internship
                        </option>

                        <option value="CONTRACT">
                            Contract
                        </option>

                    </select>


                    {/* CLEAR */}

                    {(search ||
                        statusFilter !== "ALL" ||
                        jobTypeFilter !== "ALL") && (

                        <button
                            className="clear-job-filters-btn"
                            onClick={clearFilters}
                        >
                            Clear
                        </button>

                    )}

                </div>


                {/* RESULT COUNT */}

                <div className="jobs-result-count">

                    Showing{" "}

                    <strong>
                        {filteredJobs.length}
                    </strong>{" "}

                    of{" "}

                    <strong>
                        {jobs.length}
                    </strong>{" "}

                    jobs

                </div>


                {/* =================================
                    JOB TABLE
                ================================= */}

                {filteredJobs.length === 0 ? (

                    <div className="no-jobs">

                        <div>
                            🔍
                        </div>

                        <strong>
                            No jobs found
                        </strong>

                        <p>
                            Try changing your search
                            or filters.
                        </p>

                        <button
                            className="clear-job-empty-btn"
                            onClick={clearFilters}
                        >
                            Clear Filters
                        </button>

                    </div>

                ) : (

                    <div className="jobs-table-wrapper">

                        <table>

                            <thead>

                                <tr>

                                    <th>
                                        ID
                                    </th>

                                    <th>
                                        JOB
                                    </th>

                                    <th>
                                        COMPANY
                                    </th>

                                    <th>
                                        LOCATION
                                    </th>

                                    <th>
                                        TYPE
                                    </th>

                                    <th>
                                        SALARY
                                    </th>

                                    <th>
                                        VACANCIES
                                    </th>

                                    <th>
                                        STATUS
                                    </th>

                                </tr>

                            </thead>


                            <tbody>

                                {filteredJobs.map((job) => (

                                    <tr
                                        key={job.jobId}
                                    >


                                        {/* ID */}

                                        <td>
                                            #{job.jobId}
                                        </td>


                                        {/* JOB */}

                                        <td>

                                            <div className="job-info">

                                                <div className="job-icon">
                                                    💼
                                                </div>

                                                <div>

                                                    <strong>
                                                        {job.jobTitle ||
                                                            "Untitled Job"}
                                                    </strong>

                                                    <small>
                                                        {
                                                            job.employmentType ||
                                                            job.jobType ||
                                                            "Job"
                                                        }
                                                    </small>

                                                </div>

                                            </div>

                                        </td>


                                        {/* COMPANY */}

                                        <td>

                                            <div className="job-company">

                                                <strong>
                                                    {job.companyName ||
                                                        "Unknown Company"}
                                                </strong>

                                                <small>
                                                    ID #{job.companyId}
                                                </small>

                                            </div>

                                        </td>


                                        {/* LOCATION */}

                                        <td>

                                            <div className="job-location">

                                                <strong>
                                                    {job.city || "-"}
                                                </strong>

                                                <small>
                                                    {job.state || "-"}
                                                </small>

                                            </div>

                                        </td>


                                        {/* TYPE */}

                                        <td>

                                            <span className="job-type-badge">

                                                {job.jobType ||
                                                    "N/A"}

                                            </span>

                                        </td>


                                        {/* SALARY */}

                                        <td>

                                            <span className="salary-text">

                                                {formatSalary(
                                                    job.minimumSalary,
                                                    job.maximumSalary
                                                )}

                                            </span>

                                        </td>


                                        {/* VACANCIES */}

                                        <td>

                                            <span className="vacancy-badge">

                                                {job.vacancies ??
                                                    0}

                                            </span>

                                        </td>


                                        {/* STATUS */}

                                        <td>

                                            <span
                                                className={`job-status ${String(
                                                    job.status ||
                                                    "OPEN"
                                                ).toLowerCase()}`}
                                            >
                                                {job.status ||
                                                    "OPEN"}
                                            </span>

                                        </td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    </div>

                )}

            </div>

        </div>
    );
}

export default ManageJobs;