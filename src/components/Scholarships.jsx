import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

import "./../styles/Scholarships.css";

function Scholarships() {

    const [activeCategory, setActiveCategory] = useState("All");
    const [saved, setSaved] = useState([]);
    const [scholarships, setScholarships] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");


    /* =========================================
       FETCH SCHOLARSHIPS FROM BACKEND
    ========================================= */

    useEffect(() => {

        fetch("http://localhost:8085/scholarships")

            .then((response) => {

                if (!response.ok) {
                    throw new Error("Failed to fetch scholarships");
                }

                return response.json();
            })

            .then((result) => {

                if (result.success) {

                    const formattedScholarships =
                        result.data.map((scholarship) => ({

                            id: scholarship.scholarshipId,

                            title: scholarship.title,

                            provider: scholarship.provider,

                            category: scholarship.category,

                            amount: scholarship.amount,

                            deadline: scholarship.deadline,

                            eligibility: scholarship.eligibility,

                            level: scholarship.level,

                            logo: scholarship.logo,

                            featured: scholarship.featured,

                            officialUrl: scholarship.officialUrl,

                            status: scholarship.status

                        }));

                    setScholarships(formattedScholarships);

                } else {

                    setError(
                        "Unable to fetch scholarships"
                    );

                }

            })

            .catch((err) => {

                console.error(
                    "Scholarship API Error:",
                    err
                );

                setError(
                    "Unable to connect to scholarship server"
                );

            })

            .finally(() => {

                setLoading(false);

            });

    }, []);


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
                        LOADING
                    ========================================= */}

                    {loading && (

                        <div className="scholarship-loading">
                            Loading scholarships...
                        </div>

                    )}


                    {/* =========================================
                        ERROR
                    ========================================= */}

                    {!loading && error && (

                        <div className="scholarship-error">
                            {error}
                        </div>

                    )}


                    {/* =========================================
                        FEATURED SCHOLARSHIPS
                    ========================================= */}

                    {!loading && !error && (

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

                    )}


                    {/* =========================================
                        ALL SCHOLARSHIPS
                    ========================================= */}

                    {!loading && !error && (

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


                                {filteredScholarships.length === 0 ? (

                                    <div className="no-scholarships">
                                        No scholarships found.
                                    </div>

                                ) : (

                                    filteredScholarships.map(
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
                                    )

                                )}


                            </div>


                        </section>

                    )}


                </div>


            </main>


        </div>

    );
}


export default Scholarships;