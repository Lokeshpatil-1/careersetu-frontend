import { NavLink, useNavigate } from "react-router-dom";

function CommonStudentSidebar() {

    const navigate = useNavigate();


    /* =========================================
       LOGOUT
    ========================================= */

    const handleLogout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("userId");
        localStorage.removeItem("role");
        localStorage.removeItem("fullName");
        localStorage.removeItem("email");

        navigate("/login", { replace: true });
    };


    /* =========================================
       ACTIVE NAV LINK
    ========================================= */

    const getNavClass = ({ isActive }) =>
        `dashboard-nav-link ${isActive ? "active" : ""}`;


    return (

        <aside className="dashboard-sidebar">


            {/* =========================================
                LOGO
            ========================================= */}

            <div className="dashboard-logo">

                <div className="dashboard-logo-icon">
                    C
                </div>

                <div>

                    <strong>
                        CareerSetu
                    </strong>

                    <small>
                        INDIA
                    </small>

                </div>

            </div>


            {/* =========================================
                NAVIGATION
            ========================================= */}

            <nav className="dashboard-nav">


                {/* ================= MAIN MENU ================= */}

                <p className="nav-heading">
                    MAIN MENU
                </p>


                <NavLink
                    to="/student-dashboard"
                    className={getNavClass}
                >
                    <span>⌂</span>
                    Dashboard
                </NavLink>


                <NavLink
                    to="/student/jobs"
                    className={getNavClass}
                >
                    <span>💼</span>
                    Find Jobs
                </NavLink>


                <NavLink
                    to="/student/applications"
                    className={getNavClass}
                >
                    <span>📄</span>
                    My Applications
                </NavLink>


                <NavLink
                    to="/student/saved-jobs"
                    className={getNavClass}
                >
                    <span>🔖</span>
                    Saved Jobs
                </NavLink>


                {/* ================= EXPLORE ================= */}

                <p className="nav-heading second-heading">
                    EXPLORE
                </p>


                <NavLink
                    to="/student/scholarships"
                    className={getNavClass}
                >
                    <span>🎓</span>
                    Scholarships
                </NavLink>


                <NavLink
                    to="/student/government-jobs"
                    className={getNavClass}
                >
                    <span>🏛</span>
                    Government Jobs
                </NavLink>


                {/* ================= ACCOUNT ================= */}

                <p className="nav-heading second-heading">
                    ACCOUNT
                </p>


                <NavLink
                    to="/student/profile"
                    className={getNavClass}
                >
                    <span>👤</span>
                    My Profile
                </NavLink>


                <NavLink
                    to="/student/settings"
                    className={getNavClass}
                >
                    <span>⚙</span>
                    Settings
                </NavLink>

            </nav>


            {/* =========================================
                SIDEBAR BOTTOM
            ========================================= */}

            <div className="sidebar-bottom">


                {/* CAREER TIP */}

                <div className="career-tip">

                    <span>
                        ✨
                    </span>

                    <div>

                        <strong>
                            Career Tip
                        </strong>

                        <p>
                            Keep your profile updated
                            to get better opportunities.
                        </p>

                    </div>

                </div>


                {/* LOGOUT */}

                <button
                    type="button"
                    className="logout-btn"
                    onClick={handleLogout}
                >

                    <span>
                        ↪
                    </span>

                    Logout

                </button>

            </div>

        </aside>
    );
}

export default CommonStudentSidebar;