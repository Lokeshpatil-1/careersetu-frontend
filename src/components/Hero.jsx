import { useState } from "react";
import { useNavigate } from "react-router-dom";

import "./../styles/Hero.css";

function Hero() {

    const navigate = useNavigate();

    const [activeTab, setActiveTab] = useState("Private Jobs");

    const [keyword, setKeyword] = useState("");
    const [location, setLocation] = useState("");


    /* =========================================
       SEARCH JOBS
    ========================================= */

    const handleSearch = () => {

        const searchKeyword = keyword.trim();
        const searchLocation = location.trim();

        let url = "/jobs";

        const params = new URLSearchParams();

        if (searchKeyword) {
            params.append("keyword", searchKeyword);
        }

        if (searchLocation) {
            params.append("location", searchLocation);
        }

        if (params.toString()) {
            url += `?${params.toString()}`;
        }

        navigate(url);
    };


    /* =========================================
       EXPLORE BUTTON
    ========================================= */

    const handleExplore = () => {

        if (activeTab === "Government Jobs") {

            navigate("/government-jobs");

        } else if (activeTab === "Scholarships") {

            navigate("/scholarships");

        } else {

            navigate("/jobs");

        }
    };


    /* =========================================
       POPULAR SEARCH
    ========================================= */

    const handlePopularSearch = (value) => {

        setKeyword(value);

    };


    return (

        <section
            className="hero"
            id="home"
        >

            <div className="hero-glow glow-one"></div>

            <div className="hero-glow glow-two"></div>


            <div className="hero-container">


                {/* =========================================
                    LEFT CONTENT
                ========================================= */}

                <div className="hero-content">


                    <div className="hero-badge">
                        ✨ Your Career, Our Mission
                    </div>


                    <h1>

                        Good Jobs.
                        <br />

                        Great Careers.
                        <br />

                        <span>
                            Better Future.
                        </span>

                    </h1>


                    <p>
                        One platform for all your career
                        opportunities, growth and success.
                    </p>


                    <div className="hero-actions">


                        <button
                            type="button"
                            className="explore-btn"
                            onClick={handleExplore}
                        >
                            Explore Jobs →
                        </button>


                        <button
                            type="button"
                            className="how-btn"
                            onClick={() =>
                                document
                                    .getElementById("career-opportunities")
                                    ?.scrollIntoView({
                                        behavior: "smooth"
                                    })
                            }
                        >

                            <span>
                                ▶
                            </span>

                            How it works

                        </button>

                    </div>

                </div>


                {/* =========================================
                    SEARCH PANEL
                ========================================= */}

                <div className="hero-panel">


                    {/* TABS */}

                    <div className="career-tabs">


                        <button
                            type="button"
                            className={
                                activeTab === "Private Jobs"
                                    ? "career-tab active"
                                    : "career-tab"
                            }
                            onClick={() =>
                                setActiveTab("Private Jobs")
                            }
                        >
                            💼 Private Jobs
                        </button>


                        <button
                            type="button"
                            className={
                                activeTab === "Government Jobs"
                                    ? "career-tab active"
                                    : "career-tab"
                            }
                            onClick={() =>
                                setActiveTab("Government Jobs")
                            }
                        >
                            🏛 Government Jobs
                        </button>


                        <button
                            type="button"
                            className={
                                activeTab === "Scholarships"
                                    ? "career-tab active"
                                    : "career-tab"
                            }
                            onClick={() =>
                                setActiveTab("Scholarships")
                            }
                        >
                            🎓 Scholarships
                        </button>


                        <button
                            type="button"
                            className={
                                activeTab === "Internships"
                                    ? "career-tab active"
                                    : "career-tab"
                            }
                            onClick={() =>
                                setActiveTab("Internships")
                            }
                        >
                            👤 Internships
                        </button>

                    </div>


                    {/* SEARCH */}

                    <div className="search-area">


                        <div className="search-input">

                            <span>
                                🔍
                            </span>


                            <div>

                                <label>
                                    Search Jobs
                                </label>


                                <input
                                    type="text"
                                    value={keyword}
                                    onChange={(e) =>
                                        setKeyword(e.target.value)
                                    }
                                    onKeyDown={(e) => {

                                        if (e.key === "Enter") {
                                            handleSearch();
                                        }

                                    }}
                                    placeholder="Job title or keyword"
                                />

                            </div>

                        </div>


                        <div className="search-input location-input">

                            <span>
                                📍
                            </span>


                            <div>

                                <label>
                                    Location
                                </label>


                                <input
                                    type="text"
                                    value={location}
                                    onChange={(e) =>
                                        setLocation(e.target.value)
                                    }
                                    onKeyDown={(e) => {

                                        if (e.key === "Enter") {
                                            handleSearch();
                                        }

                                    }}
                                    placeholder="City or state"
                                />

                            </div>

                        </div>


                        <button
                            type="button"
                            className="search-btn"
                            onClick={handleSearch}
                        >
                            Search Now
                        </button>

                    </div>


                    {/* POPULAR SEARCHES */}

                    <div className="popular">

                        <span>
                            Popular Searches:
                        </span>


                        <button
                            type="button"
                            onClick={() =>
                                handlePopularSearch("Developer")
                            }
                        >
                            Developer
                        </button>


                        <button
                            type="button"
                            onClick={() =>
                                handlePopularSearch("Java")
                            }
                        >
                            Java
                        </button>


                        <button
                            type="button"
                            onClick={() =>
                                handlePopularSearch("Python")
                            }
                        >
                            Python
                        </button>


                        <button
                            type="button"
                            onClick={() =>
                                handlePopularSearch("React")
                            }
                        >
                            React
                        </button>


                        <button
                            type="button"
                            onClick={() =>
                                handlePopularSearch("Bangalore")
                            }
                        >
                            Bangalore
                        </button>

                    </div>

                </div>

            </div>


            {/* =========================================
                FEATURES
            ========================================= */}

            <div className="hero-features">


                <div className="feature">

                    <div className="feature-icon">
                        ✓
                    </div>

                    <div>
                        <strong>
                            Verified Companies
                        </strong>

                        <span>
                            100% trusted
                        </span>
                    </div>

                </div>


                <div className="feature">

                    <div className="feature-icon blue">
                        ◈
                    </div>

                    <div>
                        <strong>
                            Application Tracking
                        </strong>

                        <span>
                            Track your progress
                        </span>
                    </div>

                </div>


                <div className="feature">

                    <div className="feature-icon pink">
                        ▣
                    </div>

                    <div>
                        <strong>
                            Resume Builder
                        </strong>

                        <span>
                            Create professional CV
                        </span>
                    </div>

                </div>


                <div className="feature">

                    <div className="feature-icon green">
                        ♟
                    </div>

                    <div>
                        <strong>
                            Career Guidance
                        </strong>

                        <span>
                            Expert support
                        </span>
                    </div>

                </div>

            </div>

        </section>
    );
}

export default Hero;