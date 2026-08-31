import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  getAllUsers,
  getAllAdminProperties,
  getAllAdminBookings,
  getProfile,
} from "../services/api";
//admindashborad function is created 
function AdminDashboard() {
  //navigation is cretaed
  const navigate = useNavigate();
//usestate is cretaed
  const [admin, setAdmin] = useState(null);
  const [users, setUsers] = useState([]);
  const [properties, setProperties] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  // LOAD ADMIN + DASHBOARD DATA
//useeffect creted
  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {//async menas use to make function is asychronous
    try {
      setLoading(true);
      const [
       profileResponse,
      usersResponse,
      propertiesResponse,
      bookingsResponse,
      ] = await Promise.all([//await mens wait util the promise finished
        getProfile(),
        getAllUsers(),
        getAllAdminProperties(),
        getAllAdminBookings(),
      ]);

      // Admin profile
      const profile =
        profileResponse.data?.user;
      setAdmin(profile);
      // Users
     setUsers(
        usersResponse.data?.users || []
      );
     // Properties
      setProperties(
        propertiesResponse.data?.properties || []
      );
      // Bookings
      setBookings(
        bookingsResponse.data?.bookings || []
      );
      // Save latest admin information
      if (profile) {
        localStorage.setItem(
          "user",
          JSON.stringify(profile)
        );
      }
    } catch (error) {
      console.error(
        "Admin Dashboard Error:",
        error
      );
      // Fallback localStorage user
      try {
        const storedUser =
        localStorage.getItem("user");

      if (storedUser) {
          setAdmin(
            JSON.parse(storedUser)
       );
        }
      } catch (e) {
        console.error(e);
      }
      if (
        error.response?.status === 401 ||
        error.response?.status === 403
      ) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login");
      }
    } finally {
      setLoading(false);
    }
  };


  // LOGOUT
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");
  };

  // COUNTS
  const totalUsers = users.length;
  const totalProperties =
    properties.length;
  const totalBookings =
    bookings.length;
  const pendingBookings =
    bookings.filter(
      (booking) =>
   booking.status === "pending"
    ).length;
  const totalTenants =
    users.filter(
      (user) =>
        user.role === "tenant"
    ).length;
  const totalOwners =
    users.filter(
      (user) =>
        user.role === "owner"
    ).length;

  // LOADING
  if (loading) {
    return (
      <>
        <style>{adminCSS}</style>

        <div className="admin-loading">
      <div className="admin-spinner"></div>
       <h2>
         Loading Admin Dashboard...
          </h2>
        <p>
       Please wait...
      </p>
        </div>
      </>
    );
  }

  //admin dashborad
  return (
    <>
      <style>{adminCSS}</style>
      <div className="admin-layout">
        {/*SIDEBAR */}
        <aside className="admin-sidebar">
          {/* LOGO */}
          <div className="admin-logo">
            <span>🏠</span>
            <strong>
             RentEasy
           </strong>
          </div>

          {/*ADMIN PROFILE*/}

          <div className="sidebar-profile">
            <div className="sidebar-profile-title">
              ADMIN PROFILE
            </div>
            <button
          type="button"
        className="sidebar-profile-card"
          onClick={() => navigate("/admin/profile")}
           title="Open Admin Profile"
            >
              <div className="sidebar-avatar">
              🛡️
              </div>
              <div className="sidebar-profile-info">
                <strong>
                  {admin?.name ||
                    "Administrator"}
                </strong>
                <span>
                  {admin?.email ||
                    "Admin Email"}
                </span>

                <span>
                  📞{" "}
                  {admin?.phone ||
                    "Phone not available"}
                </span>
              </div>
              <span className="profile-arrow">
                →
              </span>
            </button>
          </div>


          {/* ADMIN PANEL */}

          <div className="admin-panel-title">
            ADMIN PANEL
          </div>
          <nav className="admin-nav">
            {/* DASHBOARD */}
            <button
           className="admin-nav-item active"
           onClick={() =>
            navigate(
          "/admin/dashboard"
                )
              }
            >
              <span>📊</span>
              <span>
                Dashboard
              </span>
            </button>
            {/* USERS */}
<button
              className="admin-nav-item"
       onClick={() =>
         navigate(
           "/admin/users"
                )
              }
            >
              <span>👥</span>
              <span>
                Manage Users
              </span>
            </button>


            {/* PROPERTIES */}

            <button
              className="admin-nav-item"
              onClick={() =>
                navigate(
                  "/admin/properties"
                )
              }
            >
              <span>🏠</span>
              <span>
                Manage Properties
              </span>
            </button>
            {/* BOOKINGS */}
            <button
              className="admin-nav-item"
              onClick={() =>
            navigate(
                  "/admin/bookings"
                )
              }
            >
              <span>📅</span>
              <span>
                Manage Bookings
              </span>
            </button>

          </nav>


          {/* ADD PROPERTy*/}
          <button
            className="admin-add-property"
            onClick={() =>
              navigate(
                "/owner/add-property"
              )
            }
          >
            <span>＋</span>
            Add Property
          </button>
          {/* 
              LOGOUT
          */}

          <button
            className="admin-logout"
            onClick={handleLogout}
          >
            <span>🚪</span>
            Logout
          </button>

        </aside>


        {/* 
            MAIN CONTENT
       */}
        <main className="admin-main">
          {/* HEADER */}
          <div className="admin-header">
            <div>
              <div className="admin-small-title">
                SMART RENTAL
              </div>
              <h1>
                Admin Dashboard
              </h1>
              <p>
                Manage your rental platform.
              </p>
            </div>
            {/* TOP ADMIN INFO */}
            <button
              type="button"
              className="top-admin-profile"
              onClick={() => navigate("/admin/profile")}
              title="Open Admin Profile"
            >
              <div className="top-admin-avatar">
                🛡️
              </div>
              <div>
          <strong>
            {admin?.name ||
           "Administrator"}
          </strong>

                <span>
                  {admin?.email ||
                    "Admin Email"}
                </span>

              </div>

              <span className="top-profile-arrow">
                →
              </span>
            </button>
          </div>


          {/* =================================================
              STAT CARDS
          ================================================= */}

          <div className="admin-stats">

            {/* USERS */}

            <div className="admin-stat-card">

              <div className="stat-icon">
                👥
              </div>

              <div>
                <span>
                  Total Users
                </span>

                <strong>
                  {totalUsers}
                </strong>
              </div>

            </div>


            {/* PROPERTIES */}

            <div className="admin-stat-card">

              <div className="stat-icon">
                🏠
              </div>

              <div>
                <span>
                  Properties
                </span>

                <strong>
                  {totalProperties}
                </strong>
              </div>

            </div>


            {/* BOOKINGS */}

            <div className="admin-stat-card">

              <div className="stat-icon">
                📅
              </div>

              <div>
                <span>
                  Bookings
                </span>

                <strong>
                  {totalBookings}
                </strong>
              </div>

            </div>


            {/* PENDING */}

            <div className="admin-stat-card">

              <div className="stat-icon">
                ⏳
              </div>

              <div>
                <span>
                  Pending Bookings
                </span>

                <strong>
                  {pendingBookings}
                </strong>
              </div>

            </div>


            {/* TENANTS */}

            <div className="admin-stat-card">

              <div className="stat-icon">
                🧑
              </div>

              <div>
                <span>
                  Tenants
                </span>

                <strong>
                  {totalTenants}
                </strong>
              </div>

            </div>


            {/* OWNERS */}

            <button
              type="button"
              className="admin-stat-card owner-stat-card"
              onClick={() =>
                navigate("/admin/owners")
              }
              title="View all owners"
            >

              <div className="stat-icon">
                🏢
              </div>

              <div>
                <span>
                  Owners
                </span>

                <strong>
                  {totalOwners}
                </strong>

                <small className="owner-card-hint">
                  View owner details →
                </small>

              </div>

            </button>

          </div>


          {/* =================================================
              QUICK MANAGEMENT
          ================================================= */}

          <section className="quick-section">

            <div className="section-heading">

              <span>
                QUICK MANAGEMENT
              </span>

              <h2>
                Manage Platform
              </h2>

            </div>


            <div className="quick-grid">

              {/* USERS */}

              <button
                className="quick-card"
                onClick={() =>
                  navigate(
                    "/admin/users"
                  )
                }
              >

                <div className="quick-icon">
                  👥
                </div>

                <div className="quick-text">

                  <strong>
                    Manage Users
                  </strong>

                  <span>
                    View and manage users
                  </span>

                </div>

                <span className="quick-arrow">
                  →
                </span>

              </button>


              {/* PROPERTIES */}

              <button
                className="quick-card"
                onClick={() =>
                  navigate(
                    "/admin/properties"
                  )
                }
              >

                <div className="quick-icon">
                  🏠
                </div>

                <div className="quick-text">

                  <strong>
                    Manage Properties
                  </strong>

                  <span>
                    Manage rental properties
                  </span>

                </div>

                <span className="quick-arrow">
                  →
                </span>

              </button>


              {/* BOOKINGS */}

              <button
                className="quick-card"
                onClick={() =>
                  navigate(
                    "/admin/bookings"
                  )
                }
              >

                <div className="quick-icon">
                  📅
                </div>

                <div className="quick-text">

                  <strong>
                    Manage Bookings
                  </strong>

                  <span>
                    Manage all bookings
                  </span>

                </div>

                <span className="quick-arrow">
                  →
                </span>

              </button>


              {/* ADD PROPERTY */}

              <button
                className="quick-card"
                onClick={() =>
                  navigate(
                    "/owner/add-property"
                  )
                }
              >

                <div className="quick-icon">
                  ➕
                </div>

                <div className="quick-text">

                  <strong>
                    Add Property
                  </strong>

                  <span>
                    Add a new rental property
                  </span>

                </div>

                <span className="quick-arrow">
                  →
                </span>

              </button>

            </div>

          </section>


          {/* =================================================
              RECENT BOOKINGS
          ================================================= */}

          <section className="recent-section">

            <div className="section-heading">

              <span>
                RECENT ACTIVITY
              </span>

              <h2>
                Recent Bookings
              </h2>

            </div>


            <div className="recent-card">

              {bookings.length === 0 ? (

                <div className="no-data">
                  No bookings available.
                </div>

              ) : (

                <div className="recent-list">

                  {bookings
                    .slice(0, 5)
                    .map((booking) => (

                      <div
                        className="recent-row"
                        key={
                          booking._id
                        }
                      >

                        <div>
                          <strong>
                            {booking
                              .property
                              ?.title ||
                              "Property"}
                          </strong>

                          <span>
                            Tenant:{" "}
                            {booking
                              .tenant
                              ?.name ||
                              "-"}
                          </span>
                        </div>


                        <div>
                          <span>
                            Owner
                          </span>

                          <strong>
                            {booking
                              .owner
                              ?.name ||
                              "-"}
                          </strong>
                        </div>


                        <span
                          className={`recent-status ${
                            booking.status ||
                            "pending"
                          }`}
                        >
                          {booking.status ||
                            "pending"}
                        </span>

                      </div>

                    ))}

                </div>

              )}

            </div>

          </section>

        </main>

      </div>
    </>
  );
}


// =========================================================
// CSS
// =========================================================

const adminCSS = `

* {
  box-sizing: border-box;
}

.admin-layout {
  min-height: 100vh;
  display: flex;
  background: #f4f7fc;
  color: #111827;
  font-family: Arial, sans-serif;
}


/* =====================================================
   SIDEBAR
===================================================== */

.admin-sidebar {
  width: 285px;
  min-height: 100vh;
  background: #111827;
  color: white;
  padding: 25px 18px;
  position: sticky;
  top: 0;

  display: flex;
  flex-direction: column;
}

.admin-logo {
  display: flex;
  align-items: center;
  gap: 10px;

  font-size: 24px;

  padding: 0 10px;
  margin-bottom: 24px;
}

.admin-logo span {
  font-size: 28px;
}


/* =====================================================
   ADMIN PROFILE
===================================================== */

.sidebar-profile {
  margin-bottom: 25px;
}

.sidebar-profile-title {
  color: #a5b4fc;

  font-size: 11px;
  font-weight: 800;

  letter-spacing: 2px;

  margin: 0 8px 10px;
}

.sidebar-profile-card {
  width: 100%;

  background: #1f2937;

  border: 1px solid #374151;

  border-radius: 14px;

  padding: 14px 12px;

  display: flex;
  gap: 11px;
  align-items: center;

  color: white;
  font-family: inherit;
  text-align: left;

  cursor: pointer;

  transition:
    background 0.2s ease,
    border-color 0.2s ease,
    transform 0.2s ease;
}

.sidebar-profile-card:hover {
  background: #293548;
  border-color: #4b5563;
  transform: translateY(-1px);
}

.sidebar-profile-card:focus-visible {
  outline: 2px solid #a5b4fc;
  outline-offset: 2px;
}

.profile-arrow {
  margin-left: auto;

  color: #cbd5e1;

  font-size: 20px;
  font-weight: 700;

  flex-shrink: 0;
}

.sidebar-avatar {
  width: 46px;
  height: 46px;

  flex-shrink: 0;

  border-radius: 50%;

  background: #0f172a;

  display: flex;
  align-items: center;
  justify-content: center;

  font-size: 22px;
}

.sidebar-profile-info {
  min-width: 0;

  display: flex;
  flex-direction: column;

  gap: 4px;
}

.sidebar-profile-info strong {
  color: white;

  font-size: 14px;

  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.sidebar-profile-info span {
  color: #9ca3af;

  font-size: 11px;

  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}


/* =====================================================
   ADMIN PANEL
===================================================== */

.admin-panel-title {
  color: #9ca3af;

  font-size: 11px;
  font-weight: 800;

  letter-spacing: 2px;

  margin: 0 10px 12px;
}

.admin-nav {
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.admin-nav-item {
  width: 100%;

  border: none;
  background: transparent;

  color: #d1d5db;

  padding: 14px 15px;

  border-radius: 10px;

  display: flex;
  align-items: center;

  gap: 13px;

  font-size: 15px;
  font-weight: 600;

  cursor: pointer;

  text-align: left;
}

.admin-nav-item:hover {
  background: #1f2937;
  color: white;
}

.admin-nav-item.active {
  background: #374151;
  color: white;
}

.admin-nav-item span:first-child {
  width: 28px;
  text-align: center;
  font-size: 20px;
}


/* =====================================================
   ADD PROPERTY
===================================================== */

.admin-add-property {
  width: 100%;

  border: none;

  background: white;
  color: #111827;

  padding: 14px;

  margin-top: 25px;

  border-radius: 10px;

  font-size: 15px;
  font-weight: 700;

  cursor: pointer;
}

.admin-add-property:hover {
  background: #f3f4f6;
}


/* =====================================================
   LOGOUT
===================================================== */

.admin-logout {
  width: 100%;

  margin-top: auto;

  padding: 13px;

  border-radius: 10px;

  border: 1px solid #374151;

  background: transparent;

  color: #d1d5db;

  font-weight: 700;

  cursor: pointer;
}

.admin-logout:hover {
  background: #1f2937;
  color: white;
}


/* =====================================================
   MAIN
===================================================== */

.admin-main {
  flex: 1;

  min-width: 0;

  padding: 42px;
}


/* =====================================================
   HEADER
===================================================== */

.admin-header {
  display: flex;

  justify-content: space-between;
  align-items: center;

  gap: 30px;

  margin-bottom: 35px;
}

.admin-small-title {
  color: #5146e5;

  font-size: 13px;
  font-weight: 800;

  letter-spacing: 4px;
}

.admin-header h1 {
  margin: 8px 0 4px;

  font-size: 46px;

  line-height: 1.1;
}

.admin-header p {
  margin: 0;

  color: #64748b;

  font-size: 17px;
}

.top-admin-profile {
  min-width: 260px;

  background: white;

  border: none;

  padding: 14px 18px;

  border-radius: 16px;

  display: flex;

  align-items: center;

  gap: 13px;

  box-shadow:
    0 8px 25px rgba(15, 23, 42, 0.06);

  color: #111827;
  font-family: inherit;
  text-align: left;

  cursor: pointer;

  transition:
    box-shadow 0.2s ease,
    transform 0.2s ease;
}

.top-admin-profile:hover {
  box-shadow:
    0 12px 30px rgba(15, 23, 42, 0.10);

  transform: translateY(-1px);
}

.top-profile-arrow {
  margin-left: auto;

  color: #64748b;

  font-size: 20px;
  font-weight: 700;
}

.top-admin-avatar {
  width: 52px;
  height: 52px;

  border-radius: 50%;

  background: #111827;

  display: flex;
  align-items: center;
  justify-content: center;

  font-size: 25px;
}

.top-admin-profile strong,
.top-admin-profile span {
  display: block;
}

.top-admin-profile strong {
  font-size: 15px;
}

.top-admin-profile span {
  margin-top: 4px;

  color: #64748b;

  font-size: 12px;
}


/* =====================================================
   STATS
===================================================== */

.admin-stats {
  display: grid;

  grid-template-columns:
    repeat(3, 1fr);

  gap: 22px;

  margin-bottom: 45px;
}

.admin-stat-card {
  background: white;

  min-height: 145px;

  padding: 25px;

  border-radius: 20px;

  display: flex;
  align-items: center;

  gap: 20px;

  box-shadow:
    0 10px 30px rgba(15, 23, 42, 0.06);
}

.stat-icon {
  width: 70px;
  height: 70px;

  border-radius: 18px;

  background: #eef2ff;

  display: flex;
  align-items: center;
  justify-content: center;

  font-size: 30px;

  flex-shrink: 0;
}

.admin-stat-card span {
  display: block;

  color: #64748b;

  font-size: 15px;

  margin-bottom: 5px;
}

.admin-stat-card strong {
  display: block;

  font-size: 34px;
}


/* =====================================================
   CLICKABLE OWNER STAT CARD
===================================================== */

.owner-stat-card {
  width: 100%;
  border: none;
  text-align: left;
  cursor: pointer;
  font: inherit;
  color: inherit;

  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;
}

.owner-stat-card:hover {
  transform: translateY(-3px);

  box-shadow:
    0 14px 34px rgba(15, 23, 42, 0.10);
}

.owner-stat-card:focus-visible {
  outline: 2px solid #5146e5;
  outline-offset: 3px;
}

.owner-card-hint {
  display: block;

  margin-top: 7px;

  color: #5146e5;

  font-size: 12px;
  font-weight: 700;
}


/* =====================================================
   SECTION
===================================================== */

.section-heading span {
  color: #5146e5;

  font-size: 12px;

  font-weight: 800;

  letter-spacing: 3px;
}

.section-heading h2 {
  margin: 6px 0 22px;

  font-size: 30px;
}

.quick-section {
  margin-bottom: 45px;
}


/* =====================================================
   QUICK CARDS
===================================================== */

.quick-grid {
  display: grid;

  grid-template-columns:
    repeat(2, 1fr);

  gap: 18px;
}

.quick-card {
  border: none;

  background: #111827;

  color: white;

  border-radius: 16px;

  padding: 23px;

  display: flex;
  align-items: center;

  gap: 17px;

  text-align: left;

  cursor: pointer;

  transition: 0.2s;
}

.quick-card:hover {
  background: #1f2937;
  transform: translateY(-2px);
}

.quick-icon {
  font-size: 27px;

  width: 42px;

  text-align: center;
}

.quick-text {
  flex: 1;
}

.quick-text strong,
.quick-text span {
  display: block;
}

.quick-text strong {
  font-size: 17px;
}

.quick-text span {
  color: #cbd5e1;

  margin-top: 5px;

  font-size: 13px;
}

.quick-arrow {
  font-size: 25px;
}


/* =====================================================
   RECENT
===================================================== */

.recent-section {
  margin-bottom: 40px;
}

.recent-card {
  background: white;

  border-radius: 18px;

  padding: 10px 22px;

  box-shadow:
    0 10px 30px rgba(15, 23, 42, 0.05);
}

.recent-row {
  min-height: 82px;

  display: grid;

  grid-template-columns:
    1.5fr 1fr 120px;

  align-items: center;

  gap: 20px;

  border-bottom: 1px solid #e5e7eb;
}

.recent-row:last-child {
  border-bottom: none;
}

.recent-row strong,
.recent-row span {
  display: block;
}

.recent-row strong {
  font-size: 14px;
}

.recent-row span {
  color: #64748b;

  margin-top: 5px;

  font-size: 12px;
}

.recent-status {
  padding: 8px 12px;

  border-radius: 20px;

  text-align: center;

  font-weight: 700;
}

.recent-status.confirmed {
  background: #dcfce7;
  color: #15803d;
}

.recent-status.pending {
  background: #fff7ed;
  color: #c2410c;
}

.recent-status.rejected {
  background: #fee2e2;
  color: #dc2626;
}

.recent-status.cancelled {
  background: #e5e7eb;
  color: #374151;
}

.no-data {
  text-align: center;

  padding: 45px;

  color: #64748b;
}


/* =====================================================
   LOADING
===================================================== */

.admin-loading {
  min-height: 100vh;

  background: #f4f7fc;

  display: flex;

  flex-direction: column;

  align-items: center;
  justify-content: center;
}

.admin-spinner {
  width: 45px;
  height: 45px;

  border: 4px solid #e5e7eb;

  border-top-color: #111827;

  border-radius: 50%;

  animation:
    admin-spin 0.8s linear infinite;
}

@keyframes admin-spin {
  to {
    transform: rotate(360deg);
  }
}


/* =====================================================
   RESPONSIVE
===================================================== */

@media (max-width: 1100px) {

  .admin-sidebar {
    width: 250px;
  }

  .admin-main {
    padding: 30px;
  }

  .admin-stats {
    grid-template-columns:
      repeat(2, 1fr);
  }

}

@media (max-width: 800px) {

  .admin-layout {
    display: block;
  }

  .admin-sidebar {
    position: relative;

    width: 100%;

    min-height: auto;
  }

  .admin-nav {
    display: grid;

    grid-template-columns:
      repeat(2, 1fr);
  }

  .admin-main {
    padding: 25px 18px;
  }

  .admin-header {
    flex-direction: column;

    align-items: flex-start;
  }

  .top-admin-profile {
    width: 100%;
  }

  .quick-grid {
    grid-template-columns: 1fr;
  }

}

@media (max-width: 550px) {

  .admin-stats {
    grid-template-columns: 1fr;
  }

  .admin-header h1 {
    font-size: 35px;
  }

  .admin-nav {
    grid-template-columns: 1fr;
  }

  .recent-row {
    grid-template-columns: 1fr;
    padding: 15px 0;
    gap: 5px;
  }

}

`;

export default AdminDashboard;