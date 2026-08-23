import { Link } from "react-router-dom";
import { useState } from "react";

import "./../styles/Scholarships.css";

function Scholarships() {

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
       SAVE SCHOLARSHIP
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
       PUBLIC PAGE
    ========================================= */

    return (

        <div className="scholarships-page">


            {/* =========================================
                MAIN CONTENT
                NO STUDENT SIDEBAR
            ========================================= */}

            <main className="scholarships-main">


                {/* =========================================
                    CONTENT
                ========================================= */}

                <div className="scholarships-content">


                    {/* =========================================
                        HERO
                    ========================================= */}

                    <section className="scholarships-hero">


                        <div className="scholarships-hero-text">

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


                        {/* =====================================
                            HERO VISUAL
                        ===================================== */}

                        <div className="scholarship-hero-visual">


                            <div className="hero-orbit orbit-one">
                            </div>


                            <div className="hero-orbit orbit-two">
                            </div>


                            <div className="hero-cap">
                                🎓
                            </div>


                            <div className="hero-floating-card card-one">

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


                            <div className="hero-floating-card card-two">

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
                        FEATURED SCHOLARSHIPS
                    ========================================= */}

                    <section className="featured-section">


                        <div className="section-heading">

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


                        <div className="featured-grid">


                            {scholarships
                                .filter(
                                    (scholarship) =>
                                        scholarship.featured
                                )
                                .map((scholarship) => (

                                    <article
                                        className="featured-scholarship-card"
                                        key={scholarship.id}
                                    >


                                        <div className="featured-top">


                                            <div className="scholarship-provider-logo">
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


                                        <span className="featured-provider">
                                            {scholarship.provider}
                                        </span>


                                        <h3>
                                            {scholarship.title}
                                        </h3>


                                        <div className="featured-amount">
                                            {scholarship.amount}
                                        </div>


                                        <div className="featured-bottom">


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

                    <section className="all-scholarships-section">


                        <div className="section-heading">

                            <div>

                                <span>
                                    EXPLORE OPPORTUNITIES
                                </span>

                                <h2>
                                    Find the Right Scholarship
                                </h2>

                            </div>

                        </div>


                        {/* =====================================
                            FILTERS
                        ===================================== */}

                        <div className="scholarship-filters">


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


                        {/* =====================================
                            SCHOLARSHIP CARDS
                        ===================================== */}

                        <div className="scholarship-grid">


                            {filteredScholarships.map(
                                (scholarship) => (

                                    <article
                                        className="scholarship-card"
                                        key={scholarship.id}
                                    >


                                        <div className="scholarship-card-top">


                                            <div className="scholarship-card-logo">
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


                                        <span className="scholarship-provider">
                                            {scholarship.provider}
                                        </span>


                                        <h3>
                                            {scholarship.title}
                                        </h3>


                                        <p>
                                            {scholarship.eligibility}
                                        </p>


                                        <div className="scholarship-info-row">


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


                                        <div className="scholarship-card-footer">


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

export default Scholarships;