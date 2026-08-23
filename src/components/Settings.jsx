import { Link } from "react-router-dom";
import { useState } from "react";

import CommonStudentSidebar from "./CommonStudentSidebar";
import "./../styles/Settings.css";

function Settings() {

    const [emailNotifications, setEmailNotifications] = useState(true);
    const [jobAlerts, setJobAlerts] = useState(true);
    const [applicationUpdates, setApplicationUpdates] = useState(true);
    const [profileVisibility, setProfileVisibility] = useState(true);

    return (
        <div className="settings-page">

            {/* ================================
                SIDEBAR
            ================================= */}
            <CommonStudentSidebar />


            {/* ================================
                MAIN
            ================================= */}

            <main className="settings-main">


                {/* TOPBAR */}

                <header className="settings-topbar">

                    <div className="settings-mobile-menu">
                        ☰
                    </div>


                    <div className="settings-search">

                        <span>🔍</span>

                        <input
                            type="text"
                            placeholder="Search jobs, companies..."
                        />

                    </div>


                    <div className="settings-top-right">

                        <button className="settings-notification">
                            🔔
                            <span></span>
                        </button>


                        <div className="settings-user-mini">

                            <div className="settings-avatar-small">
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

                            <span>▾</span>

                        </div>

                    </div>

                </header>


                {/* ================================
                    CONTENT
                ================================= */}

                <div className="settings-content">


                    {/* HEADING */}

                    <div className="settings-page-heading">

                        <div>

                            <span>ACCOUNT</span>

                            <h1>
                                Settings
                            </h1>

                            <p>
                                Manage your account preferences
                                and CareerSetu experience.
                            </p>

                        </div>

                    </div>


                    {/* ================================
                        ACCOUNT
                    ================================= */}

                    <section className="settings-card">

                        <div className="settings-card-heading">

                            <div>

                                <span>
                                    ACCOUNT
                                </span>

                                <h2>
                                    Account Preferences
                                </h2>

                            </div>

                            <span className="settings-heading-icon">
                                👤
                            </span>

                        </div>


                        <div className="settings-row">

                            <div className="settings-row-icon">
                                📧
                            </div>

                            <div className="settings-row-info">

                                <strong>
                                    Email Notifications
                                </strong>

                                <p>
                                    Receive important updates
                                    and account notifications.
                                </p>

                            </div>


                            <button
                                className={
                                    emailNotifications
                                        ? "settings-toggle on"
                                        : "settings-toggle"
                                }
                                onClick={() =>
                                    setEmailNotifications(
                                        !emailNotifications
                                    )
                                }
                            >
                                <span></span>
                            </button>

                        </div>


                        <div className="settings-row">

                            <div className="settings-row-icon">
                                💼
                            </div>

                            <div className="settings-row-info">

                                <strong>
                                    Job Alerts
                                </strong>

                                <p>
                                    Get notified about new jobs
                                    matching your preferences.
                                </p>

                            </div>


                            <button
                                className={
                                    jobAlerts
                                        ? "settings-toggle on"
                                        : "settings-toggle"
                                }
                                onClick={() =>
                                    setJobAlerts(
                                        !jobAlerts
                                    )
                                }
                            >
                                <span></span>
                            </button>

                        </div>


                        <div className="settings-row">

                            <div className="settings-row-icon">
                                📄
                            </div>

                            <div className="settings-row-info">

                                <strong>
                                    Application Updates
                                </strong>

                                <p>
                                    Receive updates about your
                                    job applications.
                                </p>

                            </div>


                            <button
                                className={
                                    applicationUpdates
                                        ? "settings-toggle on"
                                        : "settings-toggle"
                                }
                                onClick={() =>
                                    setApplicationUpdates(
                                        !applicationUpdates
                                    )
                                }
                            >
                                <span></span>
                            </button>

                        </div>

                    </section>


                    {/* ================================
                        PRIVACY
                    ================================= */}

                    <section className="settings-card">

                        <div className="settings-card-heading">

                            <div>

                                <span>
                                    PRIVACY
                                </span>

                                <h2>
                                    Privacy & Visibility
                                </h2>

                            </div>

                            <span className="settings-heading-icon">
                                🔒
                            </span>

                        </div>


                        <div className="settings-row">

                            <div className="settings-row-icon">
                                👁️
                            </div>

                            <div className="settings-row-info">

                                <strong>
                                    Profile Visibility
                                </strong>

                                <p>
                                    Allow recruiters to discover
                                    your profile.
                                </p>

                            </div>


                            <button
                                className={
                                    profileVisibility
                                        ? "settings-toggle on"
                                        : "settings-toggle"
                                }
                                onClick={() =>
                                    setProfileVisibility(
                                        !profileVisibility
                                    )
                                }
                            >
                                <span></span>
                            </button>

                        </div>


                        <div className="settings-link-row">

                            <div className="settings-row-icon">
                                🔐
                            </div>

                            <div className="settings-row-info">

                                <strong>
                                    Password & Security
                                </strong>

                                <p>
                                    Manage your password and
                                    account security.
                                </p>

                            </div>

                            <button>
                                Manage →
                            </button>

                        </div>

                    </section>


                    {/* ================================
                        PREFERENCES
                    ================================= */}

                    <section className="settings-card">

                        <div className="settings-card-heading">

                            <div>

                                <span>
                                    PREFERENCES
                                </span>

                                <h2>
                                    App Preferences
                                </h2>

                            </div>

                            <span className="settings-heading-icon">
                                🎨
                            </span>

                        </div>


                        <div className="settings-select-row">

                            <div>

                                <strong>
                                    Language
                                </strong>

                                <p>
                                    Choose your preferred language.
                                </p>

                            </div>


                            <select>

                                <option>
                                    English
                                </option>

                                <option>
                                    Hindi
                                </option>

                                <option>
                                    Marathi
                                </option>

                            </select>

                        </div>


                        <div className="settings-select-row">

                            <div>

                                <strong>
                                    Theme
                                </strong>

                                <p>
                                    Choose how CareerSetu looks.
                                </p>

                            </div>


                            <select>

                                <option>
                                    Dark
                                </option>

                                <option>
                                    Light
                                </option>

                                <option>
                                    System Default
                                </option>

                            </select>

                        </div>

                    </section>


                    {/* ================================
                        DANGER ZONE
                    ================================= */}

                    <section className="settings-danger-card">

                        <div>

                            <span>
                                DANGER ZONE
                            </span>

                            <h2>
                                Account Actions
                            </h2>

                            <p>
                                These actions affect your
                                CareerSetu account.
                            </p>

                        </div>


                        <button className="settings-delete-btn">
                            Delete Account
                        </button>

                    </section>


                </div>

            </main>

        </div>
    );
}

export default Settings;