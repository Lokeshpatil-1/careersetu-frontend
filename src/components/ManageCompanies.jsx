import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./../styles/ManageCompanies.css";

function ManageCompanies() {

    const navigate = useNavigate();

    const [companies, setCompanies] = useState([]);

    const [search, setSearch] = useState("");
    const [industryFilter, setIndustryFilter] = useState("ALL");
    const [stateFilter, setStateFilter] = useState("ALL");

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");


    /* =========================================
       FETCH COMPANIES
    ========================================= */

    useEffect(() => {

        const fetchCompanies = async () => {

            try {

                const token = localStorage.getItem("token");
                const role = localStorage.getItem("role");

                if (!token || role !== "ADMIN") {
                    navigate("/login");
                    return;
                }

                const response = await axios.get(
                    "http://localhost:8085/admin/companies",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                console.log(
                    "Admin Companies Response:",
                    response.data
                );

                setCompanies(response.data);

            } catch (error) {

                console.error(
                    "Manage Companies Error:",
                    error
                );

                if (
                    error.response?.status === 401 ||
                    error.response?.status === 403
                ) {

                    localStorage.removeItem("token");
                    localStorage.removeItem("userId");
                    localStorage.removeItem("role");

                    navigate("/login");

                    return;
                }

                setError(
                    error.response?.data?.message ||
                    "Unable to load companies."
                );

            } finally {

                setLoading(false);
            }
        };

        fetchCompanies();

    }, [navigate]);


    /* =========================================
       FILTER COMPANIES
    ========================================= */

    const filteredCompanies = useMemo(() => {

        return companies.filter((company) => {

            const searchText = search
                .toLowerCase()
                .trim();


            const companyName = String(
                company.companyName || ""
            ).toLowerCase();

            const companyEmail = String(
                company.companyEmail || ""
            ).toLowerCase();

            const companyPhone = String(
                company.companyPhone || ""
            ).toLowerCase();

            const city = String(
                company.city || ""
            ).toLowerCase();

            const state = String(
                company.state || ""
            ).toLowerCase();


            const industry = String(
                company.industry || ""
            ).toUpperCase();

            const companyState = String(
                company.state || ""
            ).toUpperCase();


            const matchesSearch =
                !searchText ||
                companyName.includes(searchText) ||
                companyEmail.includes(searchText) ||
                companyPhone.includes(searchText) ||
                city.includes(searchText);


            const matchesIndustry =
                industryFilter === "ALL" ||
                industry === industryFilter;


            const matchesState =
                stateFilter === "ALL" ||
                companyState === stateFilter;


            return (
                matchesSearch &&
                matchesIndustry &&
                matchesState
            );

        });

    }, [
        companies,
        search,
        industryFilter,
        stateFilter
    ]);


    /* =========================================
       CLEAR FILTERS
    ========================================= */

    const clearFilters = () => {

        setSearch("");
        setIndustryFilter("ALL");
        setStateFilter("ALL");
    };


    /* =========================================
       LOADING
    ========================================= */

    if (loading) {

        return (
            <div className="manage-companies-loading">
                Loading Companies...
            </div>
        );
    }


    /* =========================================
       ERROR
    ========================================= */

    if (error) {

        return (
            <div className="manage-companies-error">
                {error}
            </div>
        );
    }


    return (

        <div className="manage-companies">


            {/* =====================================
                HEADER
            ===================================== */}

            <div className="manage-companies-header">

                <div>

                    <span className="companies-badge">
                        ADMIN PANEL
                    </span>

                    <h1>
                        Manage Companies 🏢
                    </h1>

                    <p>
                        View and manage all registered
                        CareerSetu companies.
                    </p>

                </div>


                <button
                    className="back-dashboard-btn"
                    onClick={() =>
                        navigate("/admin-dashboard")
                    }
                >
                    ← Dashboard
                </button>

            </div>


            {/* =====================================
                SUMMARY
            ===================================== */}

            <div className="companies-summary">

                <div>

                    <span>
                        🏢
                    </span>

                    <div>

                        <small>
                            TOTAL COMPANIES
                        </small>

                        <strong>
                            {companies.length}
                        </strong>

                    </div>

                </div>

            </div>


            {/* =====================================
                TABLE CARD
            ===================================== */}

            <div className="companies-table-card">


                {/* TABLE HEADER */}

                <div className="table-header">

                    <div>

                        <h2>
                            All Companies
                        </h2>

                        <p>
                            Registered companies on
                            CareerSetu
                        </p>

                    </div>

                </div>


                {/* =================================
                    FILTER BAR
                ================================= */}

                <div className="companies-filter-bar">


                    {/* SEARCH */}

                    <div className="companies-search">

                        <span>
                            🔍
                        </span>

                        <input
                            type="text"
                            placeholder="Search company, email, phone or city..."
                            value={search}
                            onChange={(e) =>
                                setSearch(e.target.value)
                            }
                        />

                    </div>


                    {/* INDUSTRY */}

                    <select
                        value={industryFilter}
                        onChange={(e) =>
                            setIndustryFilter(e.target.value)
                        }
                    >

                        <option value="ALL">
                            All Industries
                        </option>

                        <option value="IT">
                            IT
                        </option>

                        <option value="FINANCE">
                            Finance
                        </option>

                        <option value="HEALTHCARE">
                            Healthcare
                        </option>

                        <option value="EDUCATION">
                            Education
                        </option>

                        <option value="MANUFACTURING">
                            Manufacturing
                        </option>

                        <option value="RETAIL">
                            Retail
                        </option>

                    </select>


                    {/* STATE */}

                    <select
                        value={stateFilter}
                        onChange={(e) =>
                            setStateFilter(e.target.value)
                        }
                    >

                        <option value="ALL">
                            All States
                        </option>

                        <option value="MAHARASHTRA">
                            Maharashtra
                        </option>

                        <option value="GUJARAT">
                            Gujarat
                        </option>

                        <option value="DELHI">
                            Delhi
                        </option>

                        <option value="KARNATAKA">
                            Karnataka
                        </option>

                        <option value="TELANGANA">
                            Telangana
                        </option>

                    </select>


                    {/* CLEAR */}

                    {(search ||
                        industryFilter !== "ALL" ||
                        stateFilter !== "ALL") && (

                        <button
                            className="clear-company-filters-btn"
                            onClick={clearFilters}
                        >
                            Clear
                        </button>

                    )}

                </div>


                {/* RESULT COUNT */}

                <div className="companies-result-count">

                    Showing{" "}

                    <strong>
                        {filteredCompanies.length}
                    </strong>{" "}

                    of{" "}

                    <strong>
                        {companies.length}
                    </strong>{" "}

                    companies

                </div>


                {/* =================================
                    TABLE
                ================================= */}

                {filteredCompanies.length === 0 ? (

                    <div className="no-companies">

                        <div>
                            🔍
                        </div>

                        <strong>
                            No companies found
                        </strong>

                        <p>
                            Try changing your search
                            or filters.
                        </p>

                        <button
                            className="clear-company-empty-btn"
                            onClick={clearFilters}
                        >
                            Clear Filters
                        </button>

                    </div>

                ) : (

                    <div className="companies-table-wrapper">

                        <table>

                            <thead>

                                <tr>

                                    <th>
                                        ID
                                    </th>

                                    <th>
                                        COMPANY
                                    </th>

                                    <th>
                                        EMAIL
                                    </th>

                                    <th>
                                        PHONE
                                    </th>

                                    <th>
                                        INDUSTRY
                                    </th>

                                    <th>
                                        LOCATION
                                    </th>

                                    <th>
                                        SIZE
                                    </th>

                                </tr>

                            </thead>


                            <tbody>

                                {filteredCompanies.map(
                                    (company) => (

                                    <tr
                                        key={company.companyId}
                                    >


                                        {/* ID */}

                                        <td>
                                            #{company.companyId}
                                        </td>


                                        {/* COMPANY */}

                                        <td>

                                            <div className="company-info">

                                                <div className="company-logo">

                                                    {company.logo ? (

                                                        <img
                                                            src={company.logo}
                                                            alt={
                                                                company.companyName
                                                            }
                                                        />

                                                    ) : (

                                                        company.companyName
                                                            ?.charAt(0)
                                                            ?.toUpperCase() ||
                                                            "C"

                                                    )}

                                                </div>

                                                <div>

                                                    <strong>
                                                        {
                                                            company.companyName
                                                        }
                                                    </strong>

                                                    <small>
                                                        {
                                                            company.website ||
                                                            "No website"
                                                        }
                                                    </small>

                                                </div>

                                            </div>

                                        </td>


                                        {/* EMAIL */}

                                        <td>
                                            {
                                                company.companyEmail ||
                                                "-"
                                            }
                                        </td>


                                        {/* PHONE */}

                                        <td>
                                            {
                                                company.companyPhone ||
                                                "-"
                                            }
                                        </td>


                                        {/* INDUSTRY */}

                                        <td>

                                            <span className="industry-badge">

                                                {
                                                    company.industry ||
                                                    "N/A"
                                                }

                                            </span>

                                        </td>


                                        {/* LOCATION */}

                                        <td>

                                            <div className="company-location">

                                                <strong>
                                                    {
                                                        company.city ||
                                                        "-"
                                                    }
                                                </strong>

                                                <small>
                                                    {
                                                        company.state ||
                                                        "-"
                                                    }
                                                </small>

                                            </div>

                                        </td>


                                        {/* SIZE */}

                                        <td>
                                            {
                                                company.companySize ||
                                                "-"
                                            }
                                        </td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    </div>

                )}

            </div>

        </div>
    );
}

export default ManageCompanies;