import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./../styles/ManageApplications.css";

function ManageApplications() {

    const navigate = useNavigate();

    const [applications, setApplications] = useState([]);

    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("ALL");

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");


    /* =========================================
       FETCH APPLICATIONS
    ========================================= */

    useEffect(() => {

        const fetchApplications = async () => {

            try {

                const token = localStorage.getItem("token");
                const role = localStorage.getItem("role");

                if (!token || role !== "ADMIN") {
                    navigate("/login");
                    return;
                }

                const response = await axios.get(
                    "http://localhost:8085/admin/applications",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                console.log(
                    "Admin Applications Response:",
                    response.data
                );

                setApplications(response.data);

            } catch (error) {

                console.error(
                    "Manage Applications Error:",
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
                    "Unable to load applications."
                );

            } finally {

                setLoading(false);
            }
        };

        fetchApplications();

    }, [navigate]);


    /* =========================================
       FILTER APPLICATIONS
    ========================================= */

    const filteredApplications = useMemo(() => {

        return applications.filter((application) => {

            const searchText = search
                .toLowerCase()
                .trim();


            const studentName = String(
                application.userName || ""
            ).toLowerCase();

            const studentEmail = String(
                application.userEmail || ""
            ).toLowerCase();

            const jobTitle = String(
                application.jobTitle || ""
            ).toLowerCase();

            const companyName = String(
                application.companyName || ""
            ).toLowerCase();


            const status = String(
                application.status || ""
            ).toUpperCase();


            const matchesSearch =
                !searchText ||
                studentName.includes(searchText) ||
                studentEmail.includes(searchText) ||
                jobTitle.includes(searchText) ||
                companyName.includes(searchText);


            const matchesStatus =
                statusFilter === "ALL" ||
                status === statusFilter;


            return (
                matchesSearch &&
                matchesStatus
            );

        });

    }, [
        applications,
        search,
        statusFilter
    ]);


    /* =========================================
       CLEAR FILTERS
    ========================================= */

    const clearFilters = () => {

        setSearch("");
        setStatusFilter("ALL");
    };


    /* =========================================
       STATUS CLASS
    ========================================= */

    const getStatusClass = (status) => {

        if (!status) {
            return "under-review";
        }

        return status
            .toLowerCase()
            .replaceAll("_", "-");
    };


    /* =========================================
       STATUS TEXT
    ========================================= */

    const formatStatus = (status) => {

        if (!status) {
            return "UNDER REVIEW";
        }

        return status.replaceAll("_", " ");
    };


    /* =========================================
       DATE FORMAT
    ========================================= */

    const formatDate = (date) => {

        if (!date) {
            return "-";
        }

        return new Date(date).toLocaleDateString(
            "en-IN",
            {
                day: "2-digit",
                month: "short",
                year: "numeric"
            }
        );
    };


    /* =========================================
       LOADING
    ========================================= */

    if (loading) {

        return (
            <div className="manage-applications-loading">
                Loading Applications...
            </div>
        );
    }


    /* =========================================
       ERROR
    ========================================= */

    if (error) {

        return (
            <div className="manage-applications-error">
                {error}
            </div>
        );
    }


    return (

        <div className="manage-applications">


            {/* =====================================
                HEADER
            ===================================== */}

            <div className="manage-applications-header">

                <div>

                    <span className="applications-badge">
                        ADMIN PANEL
                    </span>

                    <h1>
                        Manage Applications 📄
                    </h1>

                    <p>
                        Monitor all job applications
                        submitted on CareerSetu.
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

            <div className="applications-summary">

                <div>

                    <span>
                        📄
                    </span>

                    <div>

                        <small>
                            TOTAL APPLICATIONS
                        </small>

                        <strong>
                            {applications.length}
                        </strong>

                    </div>

                </div>

            </div>


            {/* =====================================
                TABLE CARD
            ===================================== */}

            <div className="applications-table-card">


                {/* TABLE HEADER */}

                <div className="table-header">

                    <div>

                        <h2>
                            All Applications
                        </h2>

                        <p>
                            Student applications and
                            their current status
                        </p>

                    </div>

                </div>


                {/* =================================
                    FILTER BAR
                ================================= */}

                <div className="applications-filter-bar">


                    {/* SEARCH */}

                    <div className="applications-search">

                        <span>
                            🔍
                        </span>

                        <input
                            type="text"
                            placeholder="Search student, job or company..."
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

                        <option value="UNDER_REVIEW">
                            Under Review
                        </option>

                        <option value="PENDING">
                            Pending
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


                    {/* CLEAR */}

                    {(search ||
                        statusFilter !== "ALL") && (

                        <button
                            className="clear-application-filters-btn"
                            onClick={clearFilters}
                        >
                            Clear
                        </button>

                    )}

                </div>


                {/* RESULT COUNT */}

                <div className="applications-result-count">

                    Showing{" "}

                    <strong>
                        {filteredApplications.length}
                    </strong>{" "}

                    of{" "}

                    <strong>
                        {applications.length}
                    </strong>{" "}

                    applications

                </div>


                {/* =================================
                    TABLE
                ================================= */}

                {filteredApplications.length === 0 ? (

                    <div className="no-applications">

                        <div>
                            🔍
                        </div>

                        <strong>
                            No applications found
                        </strong>

                        <p>
                            Try changing your search
                            or status filter.
                        </p>

                        <button
                            className="clear-application-empty-btn"
                            onClick={clearFilters}
                        >
                            Clear Filters
                        </button>

                    </div>

                ) : (

                    <div className="applications-table-wrapper">

                        <table>

                            <thead>

                                <tr>

                                    <th>
                                        ID
                                    </th>

                                    <th>
                                        STUDENT
                                    </th>

                                    <th>
                                        JOB
                                    </th>

                                    <th>
                                        COMPANY
                                    </th>

                                    <th>
                                        APPLIED ON
                                    </th>

                                    <th>
                                        STATUS
                                    </th>

                                </tr>

                            </thead>


                            <tbody>

                                {filteredApplications.map(
                                    (application) => (

                                    <tr
                                        key={
                                            application.applicationId
                                        }
                                    >


                                        {/* ID */}

                                        <td>
                                            #
                                            {
                                                application.applicationId
                                            }
                                        </td>


                                        {/* STUDENT */}

                                        <td>

                                            <div className="application-user">

                                                <div className="application-avatar">

                                                    {application.userName
                                                        ?.charAt(0)
                                                        ?.toUpperCase() ||
                                                        "U"}

                                                </div>

                                                <div>

                                                    <strong>
                                                        {
                                                            application.userName
                                                        }
                                                    </strong>

                                                    <small>
                                                        {
                                                            application.userEmail
                                                        }
                                                    </small>

                                                </div>

                                            </div>

                                        </td>


                                        {/* JOB */}

                                        <td>

                                            <div className="application-job">

                                                <strong>
                                                    {
                                                        application.jobTitle
                                                    }
                                                </strong>

                                                <small>
                                                    Job #
                                                    {
                                                        application.jobId
                                                    }
                                                </small>

                                            </div>

                                        </td>


                                        {/* COMPANY */}

                                        <td>

                                            <div className="application-company">

                                                <strong>
                                                    {
                                                        application.companyName
                                                    }
                                                </strong>

                                                <small>
                                                    Company #
                                                    {
                                                        application.companyId
                                                    }
                                                </small>

                                            </div>

                                        </td>


                                        {/* DATE */}

                                        <td>

                                            <span className="application-date">

                                                {
                                                    formatDate(
                                                        application.applicationDate
                                                    )
                                                }

                                            </span>

                                        </td>


                                        {/* STATUS */}

                                        <td>

                                            <span
                                                className={`application-status ${getStatusClass(
                                                    application.status
                                                )}`}
                                            >
                                                {
                                                    formatStatus(
                                                        application.status
                                                    )
                                                }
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

export default ManageApplications;