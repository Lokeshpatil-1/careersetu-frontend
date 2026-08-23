import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./../styles/ManageUsers.css";

function ManageUsers() {

    const navigate = useNavigate();

    const [users, setUsers] = useState([]);
    const [search, setSearch] = useState("");
    const [roleFilter, setRoleFilter] = useState("ALL");
    const [statusFilter, setStatusFilter] = useState("ALL");

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");


    useEffect(() => {

        const fetchUsers = async () => {

            try {

                const token = localStorage.getItem("token");
                const role = localStorage.getItem("role");

                if (!token || role !== "ADMIN") {
                    navigate("/login");
                    return;
                }

                const response = await axios.get(
                    "http://localhost:8085/admin/users",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                console.log(
                    "Admin Users Response:",
                    response.data
                );

                setUsers(response.data);

            } catch (error) {

                console.error(
                    "Manage Users Error:",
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
                    "Unable to load users."
                );

            } finally {

                setLoading(false);
            }
        };

        fetchUsers();

    }, [navigate]);


    /* =========================================
       FILTER USERS
    ========================================= */

    const filteredUsers = useMemo(() => {

        return users.filter((user) => {

            const searchText = search
                .toLowerCase()
                .trim();

            const name = String(
                user.fullName || ""
            ).toLowerCase();

            const email = String(
                user.email || ""
            ).toLowerCase();

            const mobile = String(
                user.mobile || ""
            ).toLowerCase();

            const role = String(
                user.role || ""
            ).toUpperCase();

            const status = String(
                user.status || "ACTIVE"
            ).toUpperCase();


            const matchesSearch =
                !searchText ||
                name.includes(searchText) ||
                email.includes(searchText) ||
                mobile.includes(searchText);


            const matchesRole =
                roleFilter === "ALL" ||
                role === roleFilter;


            const matchesStatus =
                statusFilter === "ALL" ||
                status === statusFilter;


            return (
                matchesSearch &&
                matchesRole &&
                matchesStatus
            );

        });

    }, [
        users,
        search,
        roleFilter,
        statusFilter
    ]);


    /* =========================================
       RESET FILTERS
    ========================================= */

    const clearFilters = () => {

        setSearch("");
        setRoleFilter("ALL");
        setStatusFilter("ALL");
    };


    /* =========================================
       LOADING
    ========================================= */

    if (loading) {

        return (
            <div className="manage-users-loading">
                Loading Users...
            </div>
        );
    }


    /* =========================================
       ERROR
    ========================================= */

    if (error) {

        return (
            <div className="manage-users-error">
                {error}
            </div>
        );
    }


    return (

        <div className="manage-users">


            {/* =====================================
                HEADER
            ===================================== */}

            <div className="manage-users-header">

                <div>

                    <span className="users-badge">
                        ADMIN PANEL
                    </span>

                    <h1>
                        Manage Users 👥
                    </h1>

                    <p>
                        View and manage all CareerSetu users.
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

            <div className="users-summary">

                <div>

                    <span>
                        👥
                    </span>

                    <div>

                        <small>
                            TOTAL USERS
                        </small>

                        <strong>
                            {users.length}
                        </strong>

                    </div>

                </div>

            </div>


            {/* =====================================
                TABLE CARD
            ===================================== */}

            <div className="users-table-card">


                {/* TABLE HEADER */}

                <div className="table-header">

                    <div>

                        <h2>
                            All Users
                        </h2>

                        <p>
                            Registered CareerSetu accounts
                        </p>

                    </div>

                </div>


                {/* =================================
                    FILTER BAR
                ================================= */}

                <div className="users-filter-bar">


                    {/* SEARCH */}

                    <div className="users-search">

                        <span>
                            🔍
                        </span>

                        <input
                            type="text"
                            placeholder="Search name, email or mobile..."
                            value={search}
                            onChange={(e) =>
                                setSearch(e.target.value)
                            }
                        />

                    </div>


                    {/* ROLE */}

                    <select
                        value={roleFilter}
                        onChange={(e) =>
                            setRoleFilter(e.target.value)
                        }
                    >

                        <option value="ALL">
                            All Roles
                        </option>

                        <option value="ADMIN">
                            Admin
                        </option>

                        <option value="COMPANY">
                            Company
                        </option>

                        <option value="STUDENT">
                            Student
                        </option>

                    </select>


                    {/* STATUS */}

                    <select
                        value={statusFilter}
                        onChange={(e) =>
                            setStatusFilter(e.target.value)
                        }
                    >

                        <option value="ALL">
                            All Status
                        </option>

                        <option value="ACTIVE">
                            Active
                        </option>

                        <option value="INACTIVE">
                            Inactive
                        </option>

                    </select>


                    {/* CLEAR */}

                    {(search ||
                        roleFilter !== "ALL" ||
                        statusFilter !== "ALL") && (

                        <button
                            className="clear-filters-btn"
                            onClick={clearFilters}
                        >
                            Clear
                        </button>

                    )}

                </div>


                {/* RESULT COUNT */}

                <div className="users-result-count">

                    Showing{" "}
                    <strong>
                        {filteredUsers.length}
                    </strong>{" "}
                    of{" "}
                    <strong>
                        {users.length}
                    </strong>{" "}
                    users

                </div>


                {/* =================================
                    TABLE
                ================================= */}

                {filteredUsers.length === 0 ? (

                    <div className="no-users">

                        <div>
                            🔍
                        </div>

                        <strong>
                            No users found
                        </strong>

                        <p>
                            Try changing your search
                            or filters.
                        </p>

                        <button
                            className="clear-empty-btn"
                            onClick={clearFilters}
                        >
                            Clear Filters
                        </button>

                    </div>

                ) : (

                    <div className="table-wrapper">

                        <table>

                            <thead>

                                <tr>

                                    <th>
                                        ID
                                    </th>

                                    <th>
                                        USER
                                    </th>

                                    <th>
                                        EMAIL
                                    </th>

                                    <th>
                                        MOBILE
                                    </th>

                                    <th>
                                        ROLE
                                    </th>

                                    <th>
                                        STATUS
                                    </th>

                                </tr>

                            </thead>


                            <tbody>

                                {filteredUsers.map((user) => (

                                    <tr
                                        key={user.userId}
                                    >

                                        <td>
                                            #{user.userId}
                                        </td>


                                        <td>

                                            <div className="user-info">

                                                <div className="user-avatar">

                                                    {user.fullName
                                                        ?.charAt(0)
                                                        ?.toUpperCase() ||
                                                        "U"}

                                                </div>

                                                <strong>
                                                    {user.fullName ||
                                                        "Unknown User"}
                                                </strong>

                                            </div>

                                        </td>


                                        <td>
                                            {user.email || "-"}
                                        </td>


                                        <td>
                                            {user.mobile || "-"}
                                        </td>


                                        <td>

                                            <span
                                                className={`role-badge ${String(
                                                    user.role || ""
                                                ).toLowerCase()}`}
                                            >
                                                {user.role || "N/A"}
                                            </span>

                                        </td>


                                        <td>

                                            <span
                                                className={`status-badge ${String(
                                                    user.status || "ACTIVE"
                                                ).toLowerCase()}`}
                                            >
                                                {user.status ||
                                                    "ACTIVE"}
                                            </span>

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

export default ManageUsers;