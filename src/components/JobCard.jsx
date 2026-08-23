import { useNavigate } from "react-router-dom";

import "./../styles/JobCard.css";

function JobCard({
    jobId,
    title,
    company,
    location,
    salary,
    type,
    experience,
    skills
}) {

    const navigate = useNavigate();

    return (
        <div className="job-card">

            <div className="job-card-top">

                <div className="company-logo-small">
                    {company?.charAt(0)}
                </div>

                <div className="job-title-area">

                    <h3>{title}</h3>

                    <p>{company}</p>

                </div>

            </div>


            <div className="job-info">

                <span>
                    📍 {location}
                </span>

                <span>
                    💰 {salary}
                </span>

                <span>
                    💼 {type}
                </span>

                <span>
                    🎓 {experience}
                </span>

            </div>


            <div className="skill-tags">

                {skills.map((skill, index) => (

                    <span key={index}>
                        {skill}
                    </span>

                ))}

            </div>


            <div className="job-card-bottom">

                <span className="job-status">
                    ● Actively Hiring
                </span>

                <button
                    className="view-job-btn"
                    onClick={() => navigate(`/jobs/${jobId}`)}
                >
                    View Details →
                </button>

            </div>

        </div>
    );
}

export default JobCard;