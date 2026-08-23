import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./../styles/CompanyDashboard.css";

function CompanyDashboard() {

    const navigate = useNavigate();

    const [company, setCompany] = useState(null);
    const [applications, setApplications] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        const fetchCompanyDashboard = async () => {

            try {

                const userId = localStorage.getItem("userId");
                const token = localStorage.getItem("token");

                if (!userId || !token) {
                    navigate("/login");
                    return;
                }

                console.log("Company Dashboard User ID:", userId);


                // ==========================================
                // 1. GET COMPANY ID
                // ==========================================

                const companyResponse = await axios.get(
                    `http://localhost:8085/company/user/${userId}`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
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


                // ==========================================
                // 2. GET COMPANY APPLICATIONS
                // ==========================================

                const applicationsResponse = await axios.get(
                    `http://localhost:8085/applications/company/${companyId}`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                console.log(
                    "Company Applications:",
                    applicationsResponse.data
                );


                const applicationData =
                    applicationsResponse.data.data || [];

                setApplications(applicationData);


                // ==========================================
                // 3. COMPANY INFO
                // ==========================================

                setCompany({
                    companyId: companyId
                });


                setLoading(false);

            } catch (error) {

                console.error(
                    "Company Dashboard Error:",
                    error
                );

                setError(
                    error.response?.data?.message ||
                    "Unable to load company dashboard."
                );

                setLoading(false);
            }
        };


        fetchCompanyDashboard();

    }, [navigate]);


    // ==========================================
    // LOADING
    // ==========================================

    if (loading) {

        return (
            <div className="company-dashboard-loading">
                Loading Company Dashboard...
            </div>
        );
    }


    // ==========================================
    // ERROR
    // ==========================================

    if (error) {

        return (
            <div className="company-dashboard-error">
                {error}
            </div>
        );
    }


    // ==========================================
    // STATISTICS
    // ==========================================

    const totalApplications =
        applications.length;

    const appliedCount =
        applications.filter(
            app => app.status === "APPLIED"
        ).length;

    const underReviewCount =
        applications.filter(
            app => app.status === "UNDER_REVIEW"
        ).length;

    const shortlistedCount =
        applications.filter(
            app => app.status === "SHORTLISTED"
        ).length;

    const selectedCount =
        applications.filter(
            app => app.status === "SELECTED"
        ).length;

    const rejectedCount =
        applications.filter(
            app => app.status === "REJECTED"
        ).length;


    return (

        <div className="company-dashboard">

            {/* ==========================================
                HEADER
            ========================================== */}

            <div className="company-dashboard-header">

                <div>

                    <span className="dashboard-badge">
                        COMPANY DASHBOARD
                    </span>

                    <h1>
                        Welcome back 👋
                    </h1>

                    <p>
                        Manage your jobs and track candidate
                        applications from one place.
                    </p>

                </div>


                <div className="company-dashboard-actions">

                    <button
                        onClick={() =>
                            navigate("/post-job")
                        }
                    >
                        + Post New Job
                    </button>

                    <button
                        onClick={() =>
                            navigate("/company-applications")
                        }
                    >
                        View Applications
                    </button>

                </div>

            </div>


            {/* ==========================================
                STATISTICS
            ========================================== */}

            <div className="company-stats-grid">

                <div className="company-stat-card">

                    <span className="stat-icon">
                        📄
                    </span>

                    <div>

                        <small>
                            TOTAL APPLICATIONS
                        </small>

                        <h2>
                            {totalApplications}
                        </h2>

                    </div>

                </div>


                <div className="company-stat-card">

                    <span className="stat-icon">
                        ⏳
                    </span>

                    <div>

                        <small>
                            UNDER REVIEW
                        </small>

                        <h2>
                            {underReviewCount}
                        </h2>

                    </div>

                </div>


                <div className="company-stat-card">

                    <span className="stat-icon">
                        ✓
                    </span>

                    <div>

                        <small>
                            SHORTLISTED
                        </small>

                        <h2>
                            {shortlistedCount}
                        </h2>

                    </div>

                </div>


                <div className="company-stat-card">

                    <span className="stat-icon">
                        ⭐
                    </span>

                    <div>

                        <small>
                            SELECTED
                        </small>

                        <h2>
                            {selectedCount}
                        </h2>

                    </div>

                </div>

            </div>


            {/* ==========================================
                APPLICATION SUMMARY
            ========================================== */}

            <div className="company-dashboard-content">


                <div className="application-summary-card">

                    <div className="section-title">

                        <div>

                            <h2>
                                Application Overview
                            </h2>

                            <p>
                                Current candidate status
                            </p>

                        </div>

                    </div>


                    <div className="summary-list">

                        <div className="summary-row">

                            <span>
                                Applied
                            </span>

                            <strong>
                                {appliedCount}
                            </strong>

                        </div>


                        <div className="summary-row">

                            <span>
                                Under Review
                            </span>

                            <strong>
                                {underReviewCount}
                            </strong>

                        </div>


                        <div className="summary-row">

                            <span>
                                Shortlisted
                            </span>

                            <strong>
                                {shortlistedCount}
                            </strong>

                        </div>


                        <div className="summary-row">

                            <span>
                                Selected
                            </span>

                            <strong>
                                {selectedCount}
                            </strong>

                        </div>


                        <div className="summary-row">

                            <span>
                                Rejected
                            </span>

                            <strong>
                                {rejectedCount}
                            </strong>

                        </div>

                    </div>

                </div>


                {/* ==========================================
                    RECENT APPLICATIONS
                ========================================== */}

                <div className="recent-applications-card">

                    <div className="section-title">

                        <div>

                            <h2>
                                Recent Applications
                            </h2>

                            <p>
                                Latest candidates who applied
                            </p>

                        </div>


                        <button
                            onClick={() =>
                                navigate("/company-applications")
                            }
                        >
                            View All →
                        </button>

                    </div>


                    {applications.length === 0 ? (

                        <div className="no-applications">
                            No applications found.
                        </div>

                    ) : (

                        <div className="recent-applications-list">

                            {applications
                                .slice(0, 5)
                                .map((application) => (

                                    <div
                                        className="recent-application"
                                        key={
                                            application.applicationId
                                        }
                                    >

                                        <div className="candidate-avatar">
                                            {
                                                application.fullName
                                                    ?.charAt(0)
                                                    ?.toUpperCase() || "U"
                                            }
                                        </div>


                                        <div className="candidate-info">

                                            <h3>
                                                {
                                                    application.fullName ||
                                                    "Candidate"
                                                }
                                            </h3>

                                            <p>
                                                {
                                                    application.jobTitle ||
                                                    "Job Application"
                                                }
                                            </p>

                                        </div>


                                        <span
                                            className={`application-status ${String(
                                                application.status || ""
                                            ).toLowerCase()}`}
                                        >
                                            {
                                                application.status ||
                                                "APPLIED"
                                            }
                                        </span>

                                    </div>

                                ))}

                        </div>

                    )}

                </div>

            </div>

        </div>
    );
}

export default CompanyDashboard;