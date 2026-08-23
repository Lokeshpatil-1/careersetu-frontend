import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

import "./../styles/StudentScholarships.css";

function StudentScholarships() {

    const navigate = useNavigate();

    const [activeCategory, setActiveCategory] = useState("All");
    const [saved, setSaved] = useState([]);


    /* =========================================
       SCHOLARSHIP DATA
    ========================================= */

    const scholarships = [
        {
            id: 1,
            title: "AICTE Pragati Scholarship",
            provider: "AICTE",
            category: "Engineering",
            amount: "₹50,000 / Year",
            deadline: "30 September 2026",
            eligibility: "Female students pursuing technical education",
            level: "UG",
            logo: "A",
            featured: true
        },
        {
            id: 2,
            title: "Central Sector Scholarship",
            provider: "Government of India",
            category: "Merit",
            amount: "₹12,000 / Year",
            deadline: "15 October 2026",
            eligibility: "Meritorious undergraduate students",
            level: "UG",
            logo: "G",
            featured: true
        },
        {
            id: 3,
            title: "Reliance Foundation Scholarship",
            provider: "Reliance Foundation",
            category: "Private",
            amount: "₹2,00,000",
            deadline: "31 October 2026",
            eligibility: "Students with strong academic performance",
            level: "UG",
            logo: "R",
            featured: false
        },
        {
            id: 4,
            title: "Tata Capital Pankh Scholarship",
            provider: "Tata Capital",
            category: "Private",
            amount: "Up to ₹50,000",
            deadline: "20 October 2026",
            eligibility: "Students from financially weaker backgrounds",
            level: "UG",
            logo: "T",
            featured: false
        },
        {
            id: 5,
            title: "Post Matric Scholarship",
            provider: "Government of Maharashtra",
            category: "Government",
            amount: "As per scheme",
            deadline: "31 December 2026",
            eligibility: "Eligible Maharashtra students",
            level: "UG",
            logo: "M",
            featured: false
        },
        {
            id: 6,
            title: "LIC Golden Jubilee Scholarship",
            provider: "LIC India",
            category: "Merit",
            amount: "₹40,000 / Year",
            deadline: "25 November 2026",
            eligibility: "Students with excellent academic records",
            level: "UG",
            logo: "L",
            featured: false
        }
    ];


    /* =========================================
       CATEGORIES
    ========================================= */

    const categories = [
        "All",
        "Engineering",
        "Merit",
        "Government",
        "Private"
    ];


    /* =========================================
       FILTER
    ========================================= */

    const filteredScholarships =
        activeCategory === "All"
            ? scholarships
            : scholarships.filter(
                (scholarship) =>
                    scholarship.category === activeCategory
            );


    /* =========================================
       SAVE
    ========================================= */

    const toggleSave = (id) => {

        if (saved.includes(id)) {

            setSaved(
                saved.filter(
                    (savedId) => savedId !== id
                )
            );

        } else {

            setSaved([
                ...saved,
                id
            ]);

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

        navigate("/login", {
            replace: true
        });
    };


    return (

        <div className="student-scholarships-page">


            {/* =========================================
                STUDENT SIDEBAR
            ========================================= */}

            <aside className="student-scholarships-sidebar">


                {/* LOGO */}

                <div className="student-scholarships-logo">

                    <div className="student-scholarships-logo-icon">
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

                <nav className="student-scholarships-nav">

                    <p>
                        MAIN MENU
                    </p>


                    <Link
                        to="/student-dashboard"
                        className="student-scholarships-nav-link"
                    >
                        <span>⌂</span>
                        Dashboard
                    </Link>


                    <Link
                        to="/student/jobs"
                        className="student-scholarships-nav-link"
                    >
                        <span>💼</span>
                        Find Jobs
                    </Link>


                    <Link
                        to="/student/applications"
                        className="student-scholarships-nav-link"
                    >
                        <span>📄</span>
                        My Applications
                    </Link>


                    <Link
                        to="/student/saved-jobs"
                        className="student-scholarships-nav-link"
                    >
                        <span>🔖</span>
                        Saved Jobs
                    </Link>


                    <p className="student-scholarships-nav-heading">
                        EXPLORE
                    </p>


                    <Link
                        to="/student/scholarships"
                        className="student-scholarships-nav-link active"
                    >
                        <span>🎓</span>
                        Scholarships
                    </Link>


                    <Link
                        to="/student/government-jobs"
                        className="student-scholarships-nav-link"
                    >
                        <span>🏛</span>
                        Government Jobs
                    </Link>


                    <p className="student-scholarships-nav-heading">
                        ACCOUNT
                    </p>


                    <Link
                        to="/student/profile"
                        className="student-scholarships-nav-link"
                    >
                        <span>👤</span>
                        My Profile
                    </Link>


                    <Link
                        to="/student/settings"
                        className="student-scholarships-nav-link"
                    >
                        <span>⚙</span>
                        Settings
                    </Link>

                </nav>


                {/* =========================================
                    BOTTOM
                ========================================= */}

                <div className="student-scholarships-sidebar-bottom">


                    <div className="student-scholarships-career-tip">

                        <span>
                            ✨
                        </span>

                        <div>

                            <strong>
                                Career Tip
                            </strong>

                            <p>
                                Apply early and keep your
                                documents ready.
                            </p>

                        </div>

                    </div>


                    <button
                        type="button"
                        className="student-scholarships-logout"
                        onClick={handleLogout}
                    >

                        <span>
                            ↪
                        </span>

                        Logout

                    </button>

                </div>

            </aside>


            {/* =========================================
                MAIN
            ========================================= */}

            <main className="student-scholarships-main">


                {/* =========================================
                    TOPBAR
                ========================================= */}

                <header className="student-scholarships-topbar">


                    <div className="student-scholarships-mobile-menu">
                        ☰
                    </div>


                    <div className="student-scholarships-search">

                        <span>
                            🔍
                        </span>

                        <input
                            type="text"
                            placeholder="Search scholarships..."
                        />

                    </div>


                    <div className="student-scholarships-top-right">


                        <button
                            type="button"
                            className="student-scholarships-notification"
                        >
                            🔔
                            <span></span>
                        </button>


                        <div className="student-scholarships-profile">


                            <div className="student-scholarships-avatar">
                                L
                            </div>


                            <div>

                                <strong>
                                    {localStorage.getItem("fullName") ||
                                        "Student"}
                                </strong>

                                <small>
                                    Student
                                </small>

                            </div>


                            <span>
                                ▾
                            </span>

                        </div>

                    </div>

                </header>


                {/* =========================================
                    CONTENT
                ========================================= */}

                <div className="student-scholarships-content">


                    {/* =========================================
                        HERO
                    ========================================= */}

                    <section className="student-scholarships-hero">


                        <div className="student-scholarships-hero-text">

                            <span>
                                EDUCATION SUPPORT
                            </span>


                            <h1>
                                Scholarships
                                <br />
                                <em>
                                    that power your future.
                                </em>
                            </h1>


                            <p>
                                Discover financial opportunities
                                designed to help you achieve your
                                educational goals.
                            </p>

                        </div>


                        <div className="student-scholarship-hero-visual">


                            <div className="student-hero-orbit orbit-one">
                            </div>


                            <div className="student-hero-orbit orbit-two">
                            </div>


                            <div className="student-hero-cap">
                                🎓
                            </div>


                            <div className="student-hero-floating-card card-one">

                                <span>
                                    ₹
                                </span>

                                <div>

                                    <strong>
                                        Financial Aid
                                    </strong>

                                    <small>
                                        For your education
                                    </small>

                                </div>

                            </div>


                            <div className="student-hero-floating-card card-two">

                                <span>
                                    ✓
                                </span>

                                <div>

                                    <strong>
                                        100+ Opportunities
                                    </strong>

                                    <small>
                                        Available now
                                    </small>

                                </div>

                            </div>

                        </div>

                    </section>


                    {/* =========================================
                        FEATURED
                    ========================================= */}

                    <section className="student-featured-section">


                        <div className="student-scholarship-section-heading">

                            <div>

                                <span>
                                    HANDPICKED FOR YOU
                                </span>

                                <h2>
                                    Featured Scholarships
                                </h2>

                            </div>


                            <button
                                type="button"
                                onClick={() =>
                                    setActiveCategory("All")
                                }
                            >
                                View All →
                            </button>

                        </div>


                        <div className="student-featured-grid">


                            {scholarships
                                .filter(
                                    (scholarship) =>
                                        scholarship.featured
                                )
                                .map((scholarship) => (

                                    <article
                                        className="student-featured-scholarship-card"
                                        key={scholarship.id}
                                    >


                                        <div className="student-featured-top">


                                            <div className="student-scholarship-provider-logo">
                                                {scholarship.logo}
                                            </div>


                                            <button
                                                type="button"
                                                className={
                                                    saved.includes(
                                                        scholarship.id
                                                    )
                                                        ? "saved"
                                                        : ""
                                                }
                                                onClick={() =>
                                                    toggleSave(
                                                        scholarship.id
                                                    )
                                                }
                                            >
                                                {saved.includes(
                                                    scholarship.id
                                                )
                                                    ? "♥"
                                                    : "♡"}
                                            </button>

                                        </div>


                                        <span className="student-featured-provider">
                                            {scholarship.provider}
                                        </span>


                                        <h3>
                                            {scholarship.title}
                                        </h3>


                                        <div className="student-featured-amount">
                                            {scholarship.amount}
                                        </div>


                                        <div className="student-featured-bottom">


                                            <span>
                                                📅 Deadline:{" "}
                                                {scholarship.deadline}
                                            </span>


                                            <Link
                                                to={`/scholarships/${scholarship.id}`}
                                            >
                                                View Details →
                                            </Link>

                                        </div>

                                    </article>

                                ))}

                        </div>

                    </section>


                    {/* =========================================
                        ALL SCHOLARSHIPS
                    ========================================= */}

                    <section className="student-all-scholarships-section">


                        <div className="student-scholarship-section-heading">

                            <div>

                                <span>
                                    EXPLORE OPPORTUNITIES
                                </span>

                                <h2>
                                    Find the Right Scholarship
                                </h2>

                            </div>

                        </div>


                        {/* FILTERS */}

                        <div className="student-scholarship-filters">


                            {categories.map((category) => (

                                <button
                                    type="button"
                                    key={category}
                                    className={
                                        activeCategory === category
                                            ? "active"
                                            : ""
                                    }
                                    onClick={() =>
                                        setActiveCategory(category)
                                    }
                                >
                                    {category}
                                </button>

                            ))}

                        </div>


                        {/* CARDS */}

                        <div className="student-scholarship-grid">


                            {filteredScholarships.map(
                                (scholarship) => (

                                    <article
                                        className="student-scholarship-card"
                                        key={scholarship.id}
                                    >


                                        <div className="student-scholarship-card-top">


                                            <div className="student-scholarship-card-logo">
                                                {scholarship.logo}
                                            </div>


                                            <button
                                                type="button"
                                                className={
                                                    saved.includes(
                                                        scholarship.id
                                                    )
                                                        ? "saved"
                                                        : ""
                                                }
                                                onClick={() =>
                                                    toggleSave(
                                                        scholarship.id
                                                    )
                                                }
                                            >

                                                {saved.includes(
                                                    scholarship.id
                                                )
                                                    ? "♥"
                                                    : "♡"}

                                            </button>

                                        </div>


                                        <span className="student-scholarship-provider">
                                            {scholarship.provider}
                                        </span>


                                        <h3>
                                            {scholarship.title}
                                        </h3>


                                        <p>
                                            {scholarship.eligibility}
                                        </p>


                                        <div className="student-scholarship-info-row">


                                            <div>

                                                <small>
                                                    AWARD
                                                </small>

                                                <strong>
                                                    {scholarship.amount}
                                                </strong>

                                            </div>


                                            <div>

                                                <small>
                                                    LEVEL
                                                </small>

                                                <strong>
                                                    {scholarship.level}
                                                </strong>

                                            </div>

                                        </div>


                                        <div className="student-scholarship-card-footer">


                                            <span>
                                                📅{" "}
                                                {scholarship.deadline}
                                            </span>


                                            <Link
                                                to={`/scholarships/${scholarship.id}`}
                                            >
                                                Details →
                                            </Link>

                                        </div>

                                    </article>

                                )
                            )}

                        </div>

                    </section>

                </div>

            </main>

        </div>
    );
}

export default StudentScholarships;