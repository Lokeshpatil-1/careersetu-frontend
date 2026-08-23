import { Link } from "react-router-dom";
import { useState } from "react";

import CommonStudentSidebar from "./CommonStudentSidebar";
import "./../styles/Profile.css";

function Profile() {

    const [editing, setEditing] = useState(false);

    const [profile, setProfile] = useState({
        name: "Lokesh Patil",
        role: "Computer Engineering Student",
        email: "lokesh@example.com",
        phone: "+91 98765 43210",
        location: "Maharashtra, India",
        college: "Gangamai College of Engineering",
        degree: "BE Computer Engineering",
        year: "2nd Year",
        cgpa: "7.79",
        about:
            "Computer Engineering student passionate about software development, web technologies and building practical projects.",
        skills: [
            "Java",
            "C",
            "C++",
            "Python",
            "JavaScript",
            "HTML",
            "CSS",
            "SQL"
        ]
    });


    const [newSkill, setNewSkill] = useState("");


    const handleChange = (e) => {

        setProfile({
            ...profile,
            [e.target.name]: e.target.value
        });

    };


    const addSkill = () => {

        const skill = newSkill.trim();

        if (
            skill &&
            !profile.skills.includes(skill)
        ) {

            setProfile({
                ...profile,
                skills: [
                    ...profile.skills,
                    skill
                ]
            });

            setNewSkill("");

        }

    };


    const removeSkill = (skillToRemove) => {

        setProfile({
            ...profile,
            skills: profile.skills.filter(
                (skill) =>
                    skill !== skillToRemove
            )
        });

    };


    return (

        <div className="profile-page">


            {/* =================================
                SIDEBAR
            ================================= */}
            <CommonStudentSidebar />


            {/* =================================
                MAIN
            ================================= */}

            <main className="profile-main">


                {/* TOPBAR */}

                <header className="profile-topbar">


                    <div className="profile-mobile-menu">
                        ☰
                    </div>


                    <div className="profile-search">

                        <span>
                            🔍
                        </span>

                        <input
                            type="text"
                            placeholder="Search jobs, companies..."
                        />

                    </div>


                    <div className="profile-top-right">


                        <button className="profile-notification">
                            🔔
                            <span></span>
                        </button>


                        <div className="profile-user-mini">

                            <div className="profile-avatar-small">
                                L
                            </div>

                            <div>

                                <strong>
                                    Lokesh Patil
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


                {/* =================================
                    CONTENT
                ================================= */}

                <div className="profile-content">


                    {/* PAGE HEADING */}

                    <div className="profile-page-heading">

                        <div>

                            <span>
                                ACCOUNT
                            </span>

                            <h1>
                                My Profile
                            </h1>

                            <p>
                                Manage your personal information,
                                education and professional skills.
                            </p>

                        </div>


                        <button
                            className={
                                editing
                                    ? "profile-save-btn"
                                    : "profile-edit-btn"
                            }
                            onClick={() =>
                                setEditing(!editing)
                            }
                        >

                            {editing
                                ? "✓ Save Changes"
                                : "✎ Edit Profile"}

                        </button>

                    </div>


                    {/* =================================
                        PROFILE HEADER CARD
                    ================================= */}

                    <section className="profile-header-card">


                        <div className="profile-big-avatar">
                            LP

                            <span>
                                ✓
                            </span>
                        </div>


                        <div className="profile-header-info">

                            <h2>
                                {profile.name}
                            </h2>

                            <p>
                                {profile.role}
                            </p>


                            <div className="profile-location">

                                <span>
                                    📍
                                </span>

                                {profile.location}

                            </div>

                        </div>


                        <div className="profile-completion">

                            <div className="completion-top">

                                <span>
                                    PROFILE COMPLETION
                                </span>

                                <strong>
                                    85%
                                </strong>

                            </div>


                            <div className="completion-bar">

                                <div></div>

                            </div>


                            <small>
                                Almost there! Complete your
                                profile to get better job matches.
                            </small>

                        </div>

                    </section>


                    {/* =================================
                        PERSONAL INFORMATION
                    ================================= */}

                    <section className="profile-section-card">


                        <div className="profile-section-heading">

                            <div>

                                <span>
                                    PERSONAL DETAILS
                                </span>

                                <h2>
                                    Personal Information
                                </h2>

                            </div>

                            <span>
                                👤
                            </span>

                        </div>


                        <div className="profile-form-grid">


                            <div className="profile-field">

                                <label>
                                    FULL NAME
                                </label>

                                {editing ? (

                                    <input
                                        name="name"
                                        value={profile.name}
                                        onChange={handleChange}
                                    />

                                ) : (

                                    <p>
                                        {profile.name}
                                    </p>

                                )}

                            </div>


                            <div className="profile-field">

                                <label>
                                    EMAIL ADDRESS
                                </label>

                                {editing ? (

                                    <input
                                        name="email"
                                        value={profile.email}
                                        onChange={handleChange}
                                    />

                                ) : (

                                    <p>
                                        {profile.email}
                                    </p>

                                )}

                            </div>


                            <div className="profile-field">

                                <label>
                                    PHONE NUMBER
                                </label>

                                {editing ? (

                                    <input
                                        name="phone"
                                        value={profile.phone}
                                        onChange={handleChange}
                                    />

                                ) : (

                                    <p>
                                        {profile.phone}
                                    </p>

                                )}

                            </div>


                            <div className="profile-field">

                                <label>
                                    LOCATION
                                </label>

                                {editing ? (

                                    <input
                                        name="location"
                                        value={profile.location}
                                        onChange={handleChange}
                                    />

                                ) : (

                                    <p>
                                        {profile.location}
                                    </p>

                                )}

                            </div>


                        </div>

                    </section>


                    {/* =================================
                        ABOUT
                    ================================= */}

                    <section className="profile-section-card">


                        <div className="profile-section-heading">

                            <div>

                                <span>
                                    ABOUT
                                </span>

                                <h2>
                                    About Me
                                </h2>

                            </div>

                            <span>
                                ✨
                            </span>

                        </div>


                        {editing ? (

                            <textarea
                                name="about"
                                value={profile.about}
                                onChange={handleChange}
                                rows="4"
                            />

                        ) : (

                            <p className="profile-about-text">
                                {profile.about}
                            </p>

                        )}

                    </section>


                    {/* =================================
                        EDUCATION
                    ================================= */}

                    <section className="profile-section-card">


                        <div className="profile-section-heading">

                            <div>

                                <span>
                                    EDUCATION
                                </span>

                                <h2>
                                    Academic Background
                                </h2>

                            </div>

                            <span>
                                🎓
                            </span>

                        </div>


                        <div className="education-card">


                            <div className="education-icon">
                                🎓
                            </div>


                            <div className="education-info">

                                <h3>
                                    {profile.degree}
                                </h3>

                                <p>
                                    {profile.college}
                                </p>

                                <div>

                                    <span>
                                        📚 {profile.year}
                                    </span>

                                    <span>
                                        ⭐ CGPA {profile.cgpa}
                                    </span>

                                </div>

                            </div>


                            <span className="education-status">
                                Currently Studying
                            </span>

                        </div>

                    </section>


                    {/* =================================
                        SKILLS
                    ================================= */}

                    <section className="profile-section-card">


                        <div className="profile-section-heading">

                            <div>

                                <span>
                                    EXPERTISE
                                </span>

                                <h2>
                                    Skills
                                </h2>

                            </div>

                            <span>
                                💻
                            </span>

                        </div>


                        <div className="profile-skills">

                            {profile.skills.map(
                                (skill) => (

                                    <div
                                        className="profile-skill"
                                        key={skill}
                                    >

                                        {skill}

                                        {editing && (

                                            <button
                                                onClick={() =>
                                                    removeSkill(skill)
                                                }
                                            >
                                                ×
                                            </button>

                                        )}

                                    </div>

                                )
                            )}

                        </div>


                        {editing && (

                            <div className="add-skill">

                                <input
                                    value={newSkill}
                                    onChange={(e) =>
                                        setNewSkill(
                                            e.target.value
                                        )
                                    }
                                    placeholder="Add a skill..."
                                    onKeyDown={(e) => {

                                        if (
                                            e.key === "Enter"
                                        ) {
                                            addSkill();
                                        }

                                    }}
                                />

                                <button
                                    onClick={addSkill}
                                >
                                    + Add
                                </button>

                            </div>

                        )}

                    </section>


                    {/* =================================
                        RESUME
                    ================================= */}

                    <section className="profile-section-card">


                        <div className="profile-section-heading">

                            <div>

                                <span>
                                    CAREER DOCUMENT
                                </span>

                                <h2>
                                    Resume
                                </h2>

                            </div>

                            <span>
                                📄
                            </span>

                        </div>


                        <div className="resume-box">


                            <div className="resume-icon">
                                📄
                            </div>


                            <div className="resume-info">

                                <strong>
                                    Lokesh_Patil_Resume.pdf
                                </strong>

                                <small>
                                    PDF • Updated recently
                                </small>

                            </div>


                            <button>
                                View Resume
                            </button>


                            <button>
                                Replace
                            </button>

                        </div>

                    </section>


                </div>

            </main>

        </div>
    );
}

export default Profile;