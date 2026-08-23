import { useNavigate } from "react-router-dom";

import "./../styles/CareerCategories.css";

function CareerCategories() {

    const navigate = useNavigate();


    const categories = [

        {
            icon: "💼",
            title: "Private Jobs",
            description: "Find jobs from verified private companies.",
            count: "5,000+ Opportunities",
            className: "purple",
            path: "/jobs"
        },

        {
            icon: "🏛️",
            title: "Government Jobs",
            description: "Explore the latest government job opportunities.",
            count: "2,000+ Opportunities",
            className: "blue",
            path: "/government-jobs"
        },

        {
            icon: "🎓",
            title: "Scholarships",
            description: "Discover scholarships and financial support.",
            count: "500+ Scholarships",
            className: "pink",
            path: "/scholarships"
        },

        {
            icon: "🚀",
            title: "Internships",
            description: "Build real-world experience with internships.",
            count: "1,000+ Internships",
            className: "green",
            path: "/jobs"
        }

    ];


    return (

        <section
            className="career-categories"
            id="career-opportunities"
        >


            <div className="categories-heading">

                <span className="category-badge">
                    ✦ Career Opportunities
                </span>


                <h2>
                    Explore Your Opportunities
                </h2>


                <p>
                    Whatever your career goal, CareerSetu helps you
                    find the right opportunity.
                </p>

            </div>


            <div className="category-grid">


                {categories.map((category, index) => (

                    <button
                        type="button"
                        className={`category-card ${category.className}`}
                        key={index}
                        onClick={() =>
                            navigate(category.path)
                        }
                    >


                        <div className="category-card-top">

                            <div className="category-icon">
                                {category.icon}
                            </div>


                            <span className="arrow">
                                ↗
                            </span>

                        </div>


                        <h3>
                            {category.title}
                        </h3>


                        <p>
                            {category.description}
                        </p>


                        <div className="category-bottom">

                            <span>
                                {category.count}
                            </span>


                            <span className="explore-link">
                                Explore →
                            </span>

                        </div>

                    </button>

                ))}

            </div>

        </section>
    );
}

export default CareerCategories;