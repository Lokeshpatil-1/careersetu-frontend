import {
    BrowserRouter,
    Routes,
    Route,
    Outlet
} from "react-router-dom";

import Navbar from "./components/Navbar";

import Hero from "./components/Hero";
import CareerCategories from "./components/CareerCategories";
import TopCompanies from "./components/TopCompanies";
import LatestJobs from "./components/LatestJobs";

import JobDetails from "./components/JobDetails";

import Login from "./components/Login";
import Register from "./components/Register";
import ForgotPassword from "./components/ForgotPassword";

import StudentDashboard from "./components/StudentDashboard";
import FindJobs from "./components/FindJobs";
import StudentJobs from "./components/StudentJobs";

import MyApplications from "./components/MyApplications";
import SavedJobs from "./components/SavedJobs";

import Scholarships from "./components/Scholarships";
import ScholarshipDetails from "./components/ScholarshipDetails";
import StudentScholarships from "./components/StudentScholarships";

import GovernmentJobs from "./components/GovernmentJobs";

import Profile from "./components/Profile";
import Settings from "./components/Settings";

import ApplicationForm from "./components/ApplicationForm";

import CompanyApplications from "./components/CompanyApplications";
import CompanyDashboard from "./components/CompanyDashboard";

import AdminDashboard from "./components/AdminDashboard";
import ManageUsers from "./components/ManageUsers";
import ManageCompanies from "./components/ManageCompanies";
import ManageJobs from "./components/ManageJobs";
import ManageApplications from "./components/ManageApplications";
import StudentGovernmentJobs from "./components/StudentGovernmentJobs";
import StudentSavedJobs from "./components/StudentSavedJobs";



/* =====================================================
   HOME
===================================================== */

function Home() {

    return (
        <>
            <Hero />
            <CareerCategories />
            <TopCompanies />
            <LatestJobs />
        </>
    );
}


/* =====================================================
   PUBLIC LAYOUT
   Public Navbar ONLY
===================================================== */

function PublicLayout() {

    return (
        <>
            <Navbar />

            <Outlet />
        </>
    );
}


/* =====================================================
   APP
===================================================== */

function App() {

    return (

        <BrowserRouter>

            <Routes>


                {/* =================================================
                    PUBLIC WEBSITE
                ================================================= */}

                <Route element={<PublicLayout />}>


                    {/* HOME */}

                    <Route
                        path="/"
                        element={<Home />}
                    />


                    {/* AUTH */}

                    <Route
                        path="/login"
                        element={<Login />}
                    />

                    <Route
                        path="/register"
                        element={<Register />}
                    />

                    <Route
                        path="/forgot-password"
                        element={<ForgotPassword />}
                    />


                    {/* PUBLIC JOBS */}

                    <Route
                        path="/jobs"
                        element={<FindJobs />}
                    />

                    <Route
                        path="/jobs/:id"
                        element={<JobDetails />}
                    />


                    {/* PUBLIC SCHOLARSHIPS */}

                    <Route
                        path="/scholarships"
                        element={<Scholarships />}
                    />

                    <Route
                        path="/scholarships/:id"
                        element={<ScholarshipDetails />}
                    />


                    {/* PUBLIC GOVERNMENT JOBS */}

                    <Route
                        path="/government-jobs"
                        element={<GovernmentJobs />}
                    />

                </Route>


                {/* =================================================
                    STUDENT
                    NO PUBLIC NAVBAR
                ================================================= */}


                {/* STUDENT DASHBOARD */}

                <Route
                    path="/student-dashboard"
                    element={<StudentDashboard />}
                />


                {/* STUDENT JOBS */}

                <Route
                    path="/student/jobs"
                    element={<StudentJobs />}
                />


                {/* STUDENT APPLICATIONS */}

                <Route
                    path="/student/applications"
                    element={<MyApplications />}
                />


                {/* STUDENT SAVED JOBS */}

                <Route
                    path="/student/saved-jobs"
                    element={<StudentSavedJobs />}
                />


                {/* STUDENT SCHOLARSHIPS */}

                <Route
                    path="/student/scholarships"
                    element={<StudentScholarships />}
                />


                {/* STUDENT GOVERNMENT JOBS */}

               <Route
                    path="/student/government-jobs"
                    element={<StudentGovernmentJobs />}
                />


                {/* STUDENT PROFILE */}

                <Route
                    path="/student/profile"
                    element={<Profile />}
                />


                {/* STUDENT SETTINGS */}

                <Route
                    path="/student/settings"
                    element={<Settings />}
                />


                {/* STUDENT APPLICATION FORM */}

                <Route
                    path="/student/applications/:id"
                    element={<ApplicationForm />}
                />


                {/* =================================================
                    COMPANY
                    NO PUBLIC NAVBAR
                ================================================= */}

                <Route
                    path="/company-dashboard"
                    element={<CompanyDashboard />}
                />

                <Route
                    path="/company-applications"
                    element={<CompanyApplications />}
                />


                {/* =================================================
                    ADMIN
                    NO PUBLIC NAVBAR
                ================================================= */}

                <Route
                    path="/admin-dashboard"
                    element={<AdminDashboard />}
                />

                <Route
                    path="/users"
                    element={<ManageUsers />}
                />

                <Route
                    path="/companies"
                    element={<ManageCompanies />}
                />

                <Route
                    path="/admin-jobs"
                    element={<ManageJobs />}
                />

                <Route
                    path="/admin-applications"
                    element={<ManageApplications />}
                />


            </Routes>

        </BrowserRouter>
    );
}

export default App;