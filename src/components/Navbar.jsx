import { Link, useNavigate, useLocation } from "react-router-dom";
import "./../styles/Navbar.css";

function Navbar() {

    const navigate = useNavigate();
    const location = useLocation();

    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");


    /* =========================================
       DASHBOARD
    ========================================= */

    const handleDashboard = () => {

        if (role === "STUDENT") {

            navigate("/student-dashboard");

        } else if (role === "COMPANY") {

            navigate("/company-dashboard");

        } else if (role === "ADMIN") {

            navigate("/admin-dashboard");

        } else {

            navigate("/login");

        }
    };


    /* =========================================
       LOGOUT
    ========================================= */

    const handleLogout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("userId");
        localStorage.removeItem("role");
        localStorage.removeItem("fullName");
        localStorage.removeItem("email");

        navigate("/", { replace: true });
    };


    /* =========================================
       ACTIVE NAVIGATION
    ========================================= */

    const isActive = (path) => {

        return location.pathname === path
            ? "active"
            : "";
    };


    return (

        <header className="navbar">

            <div className="navbar-container">


                {/* =========================================
                    LOGO
                ========================================= */}

                <Link
                    to="/"
                    className="logo"
                >

                    <div className="logo-icon">
                        C
                    </div>


                    <div className="logo-text">

                        <span>
                            CareerSetu
                        </span>

                        <small>
                            INDIA
                        </small>

                    </div>

                </Link>


                {/* =========================================
                    NAVIGATION
                ========================================= */}

                <nav className="nav-links">


                    {/* HOME */}

                    <Link
                        to="/"
                        className={isActive("/")}
                    >
                        Home
                    </Link>


                    {/* JOBS */}

                    <Link
                        to="/jobs"
                        className={isActive("/jobs")}
                    >
                        Jobs
                    </Link>


                    {/* COMPANIES */}

                    <Link
                        to="/companies"
                        className={isActive("/companies")}
                    >
                        Companies
                    </Link>


                    {/* GOVERNMENT JOBS */}

                    <Link
                        to="/government-jobs"
                        className={isActive("/government-jobs")}
                    >
                        Government Jobs
                    </Link>


                    {/* SCHOLARSHIPS */}

                    <Link
                        to="/scholarships"
                        className={isActive("/scholarships")}
                    >
                        Scholarships
                    </Link>


                    {/* RESOURCES */}

                    <Link
                        to="/resources"
                        className={isActive("/resources")}
                    >
                        Resources
                    </Link>

                </nav>


                {/* =========================================
                    ACTIONS
                ========================================= */}

                <div className="nav-actions">


                    {/* THEME */}

                    <button
                        type="button"
                        className="theme-btn"
                    >
                        ◐
                    </button>


                    {/* =====================================
                        NOT LOGGED IN
                    ===================================== */}

                    {!token ? (

                        <>

                            <button
                                type="button"
                                className="login-btn"
                                onClick={() =>
                                    navigate("/login")
                                }
                            >
                                Login
                            </button>


                            <button
                                type="button"
                                className="register-btn"
                                onClick={() =>
                                    navigate("/register")
                                }
                            >
                                Register
                            </button>

                        </>

                    ) : (

                        /* =================================
                           LOGGED IN
                        ================================= */

                        <>

                            <button
                                type="button"
                                className="login-btn"
                                onClick={handleDashboard}
                            >
                                Dashboard
                            </button>


                            <button
                                type="button"
                                className="register-btn"
                                onClick={handleLogout}
                            >
                                Logout
                            </button>

                        </>

                    )}

                </div>

            </div>

        </header>
    );
}

export default Navbar;