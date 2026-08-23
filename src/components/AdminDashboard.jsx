import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./../styles/AdminDashboard.css";

function AdminDashboard() {

    const navigate = useNavigate();

    const [dashboard, setDashboard] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        const fetchDashboard = async () => {

            try {

                const token = localStorage.getItem("token");
                const role = localStorage.getItem("role");

                if (!token || role !== "ADMIN") {
                    navigate("/login");
                    return;
                }

                const response = await axios.get(
                    "http://localhost:8085/admin/dashboard",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                console.log(
                    "Admin Dashboard Response:",
                    response.data
                );

                setDashboard(response.data);

            } catch (error) {

                console.error(
                    "Admin Dashboard Error:",
                    error
                );

                if (error.response?.status === 401 ||
                    error.response?.status === 403) {

                    localStorage.removeItem("token");
                    localStorage.removeItem("userId");
                    localStorage.removeItem("role");

                    navigate("/login");

                    return;
                }

                setError(
                    error.response?.data?.message ||
                    "Unable to load Admin Dashboard."
                );

            } finally {

                setLoading(false);
            }
        };

        fetchDashboard();

    }, [navigate]);


    /* =========================================
       LOGOUT
    ========================================= */

    const handleLogout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("userId");
        localStorage.removeItem("role");

        navigate("/login");
    };


    /* =========================================
       LOADING
    ========================================= */

    if (loading) {

        return (
            <div className="admin-dashboard-loading">
                Loading Admin Dashboard...
            </div>
        );
    }


    /* =========================================
       ERROR
    ========================================= */

    if (error) {

        return (
            <div className="admin-dashboard-error">
                {error}
            </div>
        );
    }


    /* =========================================
       NO DATA
    ========================================= */

    if (!dashboard) {

        return (
            <div className="admin-dashboard-error">
                Dashboard data not available.
            </div>
        );
    }


    return (

        <div className="admin-dashboard">


            {/* =====================================
                HEADER
            ===================================== */}

            <div className="admin-dashboard-header">

                <div>

                    <span className="admin-badge">
                        ADMIN PANEL
                    </span>

                    <h1>
                        Welcome Admin 👋
                    </h1>

                    <p>
                        Manage CareerSetu users, companies,
                        jobs and applications.
                    </p>

                </div>


                {/* LOGOUT */}

                <button
                    className="admin-logout-btn"
                    onClick={handleLogout}
                >
                    Logout ↪
                </button>

            </div>


            {/* =====================================
                MAIN STATISTICS
            ===================================== */}

            <div className="admin-stats-grid">


                {/* USERS */}

                <div className="admin-stat-card">

                    <div className="admin-stat-icon">
                        👥
                    </div>

                    <div>

                        <small>
                            TOTAL USERS
                        </small>

                        <h2>
                            {dashboard.totalUsers}
                        </h2>

                    </div>

                </div>


                {/* COMPANIES */}

                <div className="admin-stat-card">

                    <div className="admin-stat-icon">
                        🏢
                    </div>

                    <div>

                        <small>
                            COMPANIES
                        </small>

                        <h2>
                            {dashboard.totalCompanies}
                        </h2>

                    </div>

                </div>


                {/* JOBS */}

                <div className="admin-stat-card">

                    <div className="admin-stat-icon">
                        💼
                    </div>

                    <div>

                        <small>
                            TOTAL JOBS
                        </small>

                        <h2>
                            {dashboard.totalJobs}
                        </h2>

                    </div>

                </div>


                {/* APPLICATIONS */}

                <div className="admin-stat-card">

                    <div className="admin-stat-icon">
                        📄
                    </div>

                    <div>

                        <small>
                            APPLICATIONS
                        </small>

                        <h2>
                            {dashboard.totalApplications}
                        </h2>

                    </div>

                </div>

            </div>


            {/* =====================================
                APPLICATION STATUS
            ===================================== */}

            <div className="admin-section">

                <div className="admin-section-header">

                    <div>

                        <h2>
                            Application Overview
                        </h2>

                        <p>
                            Current application status
                        </p>

                    </div>

                </div>


                <div className="admin-status-grid">


                    {/* SHORTLISTED */}

                    <div className="admin-status-card">

                        <span>
                            🎯
                        </span>

                        <div>

                            <small>
                                SHORTLISTED
                            </small>

                            <strong>
                                {dashboard.shortlisted}
                            </strong>

                        </div>

                    </div>


                    {/* SELECTED */}

                    <div className="admin-status-card">

                        <span>
                            ⭐
                        </span>

                        <div>

                            <small>
                                SELECTED
                            </small>

                            <strong>
                                {dashboard.selected}
                            </strong>

                        </div>

                    </div>


                    {/* REJECTED */}

                    <div className="admin-status-card">

                        <span>
                            ❌
                        </span>

                        <div>

                            <small>
                                REJECTED
                            </small>

                            <strong>
                                {dashboard.rejected}
                            </strong>

                        </div>

                    </div>

                </div>

            </div>


            {/* =====================================
                QUICK ACTIONS
            ===================================== */}

            <div className="admin-section">

                <div className="admin-section-header">

                    <div>

                        <h2>
                            Quick Actions
                        </h2>

                        <p>
                            Manage the CareerSetu platform
                        </p>

                    </div>

                </div>


                <div className="admin-actions-grid">


                    {/* USERS */}

                    <button
                        onClick={() =>
                            navigate("/users")
                        }
                    >

                        👥

                        <span>
                            Manage Users
                        </span>

                    </button>


                    {/* COMPANIES */}

                    <button
                        onClick={() =>
                            navigate("/companies")
                        }
                    >

                        🏢

                        <span>
                            Manage Companies
                        </span>

                    </button>


                    {/* JOBS */}

                    <button
                        onClick={() =>
                            navigate("/admin-jobs")
                        }
                    >

                        💼

                        <span>
                            Manage Jobs
                        </span>

                    </button>


                    {/* APPLICATIONS */}

                    <button
                        onClick={() =>
                            navigate("/admin-applications")
                        }
                    >

                        📄

                        <span>
                            View Applications
                        </span>

                    </button>

                </div>

            </div>

        </div>
    );
}

export default AdminDashboard;