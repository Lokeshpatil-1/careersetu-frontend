import { useNavigate } from "react-router-dom";

import "./../styles/TopCompanies.css";

function TopCompanies() {

    const navigate = useNavigate();


    const companies = [

        {
            name: "Infosys",
            shortName: "I",
            industry: "IT & Software",
            jobs: "120+ Jobs"
        },

        {
            name: "TCS",
            shortName: "T",
            industry: "Technology",
            jobs: "250+ Jobs"
        },

        {
            name: "Wipro",
            shortName: "W",
            industry: "IT Services",
            jobs: "95+ Jobs"
        },

        {
            name: "Accenture",
            shortName: "A",
            industry: "Consulting & IT",
            jobs: "180+ Jobs"
        },

        {
            name: "Microsoft",
            shortName: "M",
            industry: "Technology",
            jobs: "75+ Jobs"
        }

    ];


    const handleCompanyJobs = (companyName) => {

        navigate(
            `/jobs?company=${encodeURIComponent(companyName)}`
        );

    };


    return (

        <section
            className="top-companies"
            id="companies"
        >


            <div className="section-heading">

                <span className="section-badge">
                    🏢 Top Employers
                </span>


                <h2>
                    Explore Top Companies
                </h2>


                <p>
                    Discover career opportunities from India's
                    leading companies and global employers.
                </p>

            </div>


            <div className="company-list">


                {companies.map((company, index) => (

                    <div
                        className="company-card"
                        key={index}
                    >


                        <div className="company-top">

                            <div className="company-logo">
                                {company.shortName}
                            </div>


                            <span className="verified">
                                ✓
                            </span>

                        </div>


                        <h3>
                            {company.name}
                        </h3>


                        <p className="industry">
                            {company.industry}
                        </p>


                        <div className="company-bottom">

                            <span>
                                💼 {company.jobs}
                            </span>


                            <button
                                type="button"
                                onClick={() =>
                                    handleCompanyJobs(
                                        company.name
                                    )
                                }
                            >
                                View →
                            </button>

                        </div>

                    </div>

                ))}

            </div>


            <button
                type="button"
                className="view-companies"
                onClick={() =>
                    navigate("/jobs")
                }
            >
                View All Companies →
            </button>

        </section>
    );
}

export default TopCompanies;