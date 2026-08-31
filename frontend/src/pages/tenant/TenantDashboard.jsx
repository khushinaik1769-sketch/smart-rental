import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  getProfile,
  getSavedProperties,
  getTenantRequests,
  getTenantBookings,
} from "../../services/api";

function TenantDashboard() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);

  const [savedProperties, setSavedProperties] =
    useState([]);

  const [requests, setRequests] =
    useState([]);

  const [bookings, setBookings] =
    useState([]);

  const [loading, setLoading] =
    useState(true);


  // =====================================================
  // LOAD TENANT DATA
  // =====================================================

  useEffect(() => {
    loadTenantData();
  }, []);


  const loadTenantData = async () => {
    try {
      setLoading(true);

      const [
        profileResponse,
        savedResponse,
        requestsResponse,
        bookingsResponse,
      ] = await Promise.all([
        getProfile(),
        getSavedProperties(),
        getTenantRequests(),
        getTenantBookings(),
      ]);


      // =================================================
      // PROFILE
      // =================================================

      const profileUser =
        profileResponse.data?.user;

      if (profileUser) {
        setUser(profileUser);

        localStorage.setItem(
          "user",
          JSON.stringify(profileUser)
        );
      } else {
        const storedUser =
          localStorage.getItem("user");

        if (storedUser) {
          setUser(
            JSON.parse(storedUser)
          );
        }
      }


      // =================================================
      // SAVED PROPERTIES
      // =================================================

      const savedData =
        savedResponse.data;

      const savedList =
        savedData?.savedProperties ||
        savedData?.properties ||
        savedData?.data ||
        [];

      setSavedProperties(
        Array.isArray(savedList)
          ? savedList
          : []
      );


      // =================================================
      // RENTAL REQUESTS
      // =================================================

      const requestData =
        requestsResponse.data;

      const requestList =
        requestData?.requests ||
        requestData?.rentalRequests ||
        requestData?.data ||
        [];

      setRequests(
        Array.isArray(requestList)
          ? requestList
          : []
      );


      // =================================================
      // BOOKINGS
      // =================================================

      const bookingData =
        bookingsResponse.data;

      const bookingList =
        bookingData?.bookings ||
        bookingData?.data ||
        [];

      setBookings(
        Array.isArray(bookingList)
          ? bookingList
          : []
      );

    } catch (error) {
      console.error(
        "Tenant Dashboard Error:",
        error
      );

      try {
        const storedUser =
          localStorage.getItem("user");

        if (storedUser) {
          setUser(
            JSON.parse(storedUser)
          );
        }
      } catch (parseError) {
        console.error(
          "User Parse Error:",
          parseError
        );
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


  // =====================================================
  // ACTUAL COUNTS
  // =====================================================

  const savedCount =
    savedProperties.length;

  const requestCount =
    requests.length;

  const now = new Date();

  const upcomingVisits =
    bookings.filter((booking) => {

      if (
        !booking.visitDate ||
        booking.status === "cancelled" ||
        booking.status === "rejected"
      ) {
        return false;
      }

      return (
        new Date(
          booking.visitDate
        ) >= now
      );
    }).length;


  const confirmedBookings =
    bookings.filter(
      (booking) =>
        booking.status === "confirmed"
    ).length;


  // =====================================================
  // RECENT REQUESTS
  // =====================================================

  const recentRequests =
    [...requests]
      .sort((a, b) => {

        const dateA = new Date(
          a.createdAt ||
            a.updatedAt ||
            0
        );

        const dateB = new Date(
          b.createdAt ||
            b.updatedAt ||
            0
        );

        return dateB - dateA;
      })
      .slice(0, 5);


  // =====================================================
  // LOADING
  // =====================================================

  if (loading) {
    return (
      <>
        <style>{tenantCSS}</style>

        <div className="tenant-loading">

          <div className="tenant-spinner"></div>

          <h2>
            Loading Tenant Dashboard...
          </h2>

          <p>
            Please wait...
          </p>

        </div>
      </>
    );
  }


  // =====================================================
  // DASHBOARD
  // =====================================================

  return (
    <>
      <style>{tenantCSS}</style>

      <div className="tenant-layout">


        {/* =================================================
            SIDEBAR
        ================================================= */}

        <aside className="tenant-sidebar">

          {/* LOGO */}

          <div className="tenant-logo">

            <span>
              🏠
            </span>

            <strong>
              RentEasy
            </strong>

          </div>


          {/* TENANT PROFILE */}

          <div className="tenant-sidebar-profile">

            <div className="tenant-profile-label">
              TENANT PROFILE
            </div>

            <button
              type="button"
              className="tenant-profile-card"
              onClick={() =>
                navigate(
                  "/tenant/profile"
                )
              }
              title="Open Profile"
            >

              <div className="tenant-profile-avatar">
                👤
              </div>

              <div className="tenant-profile-info">

                <strong>
                  {user?.name ||
                    "Tenant"}
                </strong>

                <span>
                  {user?.email ||
                    "Email not available"}
                </span>

                <span>
                  📞{" "}
                  {user?.phone ||
                    "Phone not available"}
                </span>

              </div>

              <span className="tenant-profile-arrow">
                →
              </span>

            </button>

          </div>


          {/* PANEL */}

          <div className="tenant-panel-label">
            TENANT PANEL
          </div>


          <nav className="tenant-nav">

            {/* DASHBOARD */}

            <button
              type="button"
              className="tenant-nav-item active"
              onClick={() =>
                navigate(
                  "/tenant/dashboard"
                )
              }
            >
              <span>📊</span>
              Dashboard
            </button>


            {/* FIND PROPERTY */}

            <button
              type="button"
              className="tenant-nav-item"
              onClick={() =>
                navigate(
                  "/properties"
                )
              }
            >
              <span>🔍</span>
              Find Property
            </button>


            {/* SAVED */}

            <button
              type="button"
              className="tenant-nav-item"
              onClick={() =>
                navigate(
                  "/tenant/saved"
                )
              }
            >
              <span>❤️</span>
              Saved Properties
            </button>


            {/* REQUESTS */}

            <button
              type="button"
              className="tenant-nav-item"
              onClick={() =>
                navigate(
                  "/tenant/requests"
                )
              }
            >
              <span>📋</span>
              My Requests
            </button>


            {/* BOOKINGS */}

            <button
              type="button"
              className="tenant-nav-item"
              onClick={() =>
                navigate(
                  "/tenant/bookings"
                )
              }
            >
              <span>📅</span>
              My Bookings
            </button>


            {/* PROFILE */}

            <button
              type="button"
              className="tenant-nav-item"
              onClick={() =>
                navigate(
                  "/tenant/profile"
                )
              }
            >
              <span>👤</span>
              My Profile
            </button>

          </nav>


          {/* FIND PROPERTY */}

          <button
            type="button"
            className="tenant-find-property"
            onClick={() =>
              navigate("/properties")
            }
          >
            🔍 Find Property
          </button>


          {/* LOGOUT */}

          <button
            type="button"
            className="tenant-logout"
            onClick={() => {

              localStorage.removeItem(
                "token"
              );

              localStorage.removeItem(
                "user"
              );

              navigate("/login");

            }}
          >
            🚪 Logout
          </button>

        </aside>


        {/* =================================================
            MAIN
        ================================================= */}

        <main className="tenant-main">


          {/* HEADER */}

          <header className="tenant-header">

            <div>

              <span className="tenant-heading-label">
                TENANT DASHBOARD
              </span>

              <h1>
                Welcome back! 👋
              </h1>

              <p>
                Find and manage your
                perfect rental place.
              </p>

            </div>

          </header>


          {/* =================================================
              STATS
          ================================================= */}

          <section className="tenant-stats">


            {/* SAVED PROPERTIES */}

            <button
              type="button"
              className="tenant-stat-card"
              onClick={() =>
                navigate(
                  "/tenant/saved"
                )
              }
            >

              <div className="tenant-stat-icon">
                ❤️
              </div>

              <div>

                <span>
                  Saved Properties
                </span>

                <strong>
                  {savedCount}
                </strong>

              </div>

            </button>


            {/* BOOKING REQUESTS */}

            <button
              type="button"
              className="tenant-stat-card"
              onClick={() =>
                navigate(
                  "/tenant/requests"
                )
              }
            >

              <div className="tenant-stat-icon">
                📩
              </div>

              <div>

                <span>
                  Booking Requests
                </span>

                <strong>
                  {requestCount}
                </strong>

              </div>

            </button>


            {/* UPCOMING VISITS */}

            <button
              type="button"
              className="tenant-stat-card"
              onClick={() =>
                navigate(
                  "/tenant/bookings"
                )
              }
            >

              <div className="tenant-stat-icon">
                📅
              </div>

              <div>

                <span>
                  Upcoming Visits
                </span>

                <strong>
                  {upcomingVisits}
                </strong>

              </div>

            </button>


            {/* CONFIRMED BOOKINGS */}

            <button
              type="button"
              className="tenant-stat-card"
              onClick={() =>
                navigate(
                  "/tenant/bookings"
                )
              }
            >

              <div className="tenant-stat-icon">
                ✓
              </div>

              <div>

                <span>
                  Confirmed Bookings
                </span>

                <strong>
                  {confirmedBookings}
                </strong>

              </div>

            </button>

          </section>


          {/* =================================================
              RECENT REQUESTS
          ================================================= */}

          <section className="tenant-section">

            <div className="tenant-section-heading">

              <div>

                <span>
                  RECENT ACTIVITY
                </span>

                <h2>
                  Recent Requests
                </h2>

              </div>


              <button
                type="button"
                onClick={() =>
                  navigate(
                    "/tenant/requests"
                  )
                }
              >
                View All →
              </button>

            </div>


            <div className="tenant-recent-card">

              {recentRequests.length ===
              0 ? (

                <div className="tenant-no-data">
                  No rental requests found.
                </div>

              ) : (

                <div className="tenant-table-wrapper">

                  <table className="tenant-table">

                    <thead>

                      <tr>

                        <th>
                          Property
                        </th>

                        <th>
                          Location
                        </th>

                        <th>
                          Date
                        </th>

                        <th>
                          Status
                        </th>

                      </tr>

                    </thead>


                    <tbody>

                      {recentRequests.map(
                        (request, index) => {

                          const property =
                            request.property ||
                            request.propertyId ||
                            {};

                          const propertyTitle =
                            property.title ||
                            request.title ||
                            "Property";

                          const location =
                            property.location ||
                            property.city ||
                            request.location ||
                            "-";

                          const dateValue =
                            request.createdAt ||
                            request.updatedAt ||
                            request.visitDate;

                          const formattedDate =
                            dateValue
                              ? new Date(
                                  dateValue
                                ).toLocaleDateString(
                                  "en-IN"
                                )
                              : "-";

                          const status =
                            request.status ||
                            request.requestStatus ||
                            "pending";

                          return (
                            <tr
                              key={
                                request._id ||
                                `${propertyTitle}-${index}`
                              }
                            >

                              <td>
                                <strong>
                                  {
                                    propertyTitle
                                  }
                                </strong>
                              </td>

                              <td>
                                {location}
                              </td>

                              <td>
                                {
                                  formattedDate
                                }
                              </td>

                              <td>

                                <span
                                  className={`tenant-status ${String(
                                    status
                                  ).toLowerCase()}`}
                                >
                                  {status}
                                </span>

                              </td>

                            </tr>
                          );

                        }
                      )}

                    </tbody>

                  </table>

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
// TENANT CSS
// =========================================================

const tenantCSS = `

* {
  box-sizing: border-box;
}

.tenant-layout {
  min-height: 100vh;

  display: flex;

  background: #f4f7fc;

  color: #111827;

  font-family:
    Arial,
    Helvetica,
    sans-serif;
}


/* =====================================================
   SIDEBAR
===================================================== */

.tenant-sidebar {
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

.tenant-logo {
  display: flex;

  align-items: center;

  gap: 10px;

  padding: 0 10px;

  margin-bottom: 24px;

  font-size: 24px;
}

.tenant-logo span {
  font-size: 28px;
}


/* =====================================================
   TENANT PROFILE
===================================================== */

.tenant-sidebar-profile {
  margin-bottom: 25px;
}

.tenant-profile-label {
  color: #a5b4fc;

  font-size: 11px;

  font-weight: 800;

  letter-spacing: 2px;

  margin: 0 8px 10px;
}

.tenant-profile-card {
  width: 100%;

  border: 1px solid #374151;

  background: #1f2937;

  color: white;

  border-radius: 14px;

  padding: 14px 12px;

  display: flex;

  align-items: center;

  gap: 10px;

  text-align: left;

  cursor: pointer;

  font-family: inherit;
}

.tenant-profile-card:hover {
  background: #293548;

  border-color: #4b5563;
}

.tenant-profile-avatar {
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

.tenant-profile-info {
  min-width: 0;

  flex: 1;

  display: flex;

  flex-direction: column;

  gap: 4px;
}

.tenant-profile-info strong {
  font-size: 14px;

  white-space: nowrap;

  overflow: hidden;

  text-overflow: ellipsis;
}

.tenant-profile-info span {
  color: #9ca3af;

  font-size: 11px;

  white-space: nowrap;

  overflow: hidden;

  text-overflow: ellipsis;
}

.tenant-profile-arrow {
  margin-left: auto;

  color: #cbd5e1;

  font-size: 20px;

  font-weight: 700;
}


/* =====================================================
   TENANT PANEL
===================================================== */

.tenant-panel-label {
  color: #9ca3af;

  font-size: 11px;

  font-weight: 800;

  letter-spacing: 2px;

  margin: 0 10px 12px;
}

.tenant-nav {
  display: flex;

  flex-direction: column;

  gap: 7px;
}

.tenant-nav-item {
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

.tenant-nav-item:hover {
  background: #1f2937;

  color: white;
}

.tenant-nav-item.active {
  background: #374151;

  color: white;
}

.tenant-nav-item span:first-child {
  width: 28px;

  text-align: center;

  font-size: 20px;
}


/* =====================================================
   FIND PROPERTY
===================================================== */

.tenant-find-property {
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


/* =====================================================
   LOGOUT
===================================================== */

.tenant-logout {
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

.tenant-logout:hover {
  background: #1f2937;

  color: white;
}


/* =====================================================
   MAIN
===================================================== */

.tenant-main {
  flex: 1;

  min-width: 0;

  padding: 42px;
}


/* =====================================================
   HEADER
===================================================== */

.tenant-header {
  display: flex;

  align-items: flex-start;

  margin-bottom: 35px;
}

.tenant-heading-label {
  color: #5146e5;

  font-size: 13px;

  font-weight: 800;

  letter-spacing: 4px;
}

.tenant-header h1 {
  margin: 8px 0 4px;

  font-size: 46px;

  line-height: 1.1;
}

.tenant-header p {
  margin: 0;

  color: #64748b;

  font-size: 17px;
}


/* =====================================================
   STATS
===================================================== */

.tenant-stats {
  display: grid;

  grid-template-columns:
    repeat(4, 1fr);

  gap: 22px;

  margin-bottom: 45px;
}

.tenant-stat-card {
  min-height: 130px;

  background: white;

  border: none;

  border-radius: 18px;

  padding: 24px;

  display: flex;

  align-items: center;

  gap: 18px;

  text-align: left;

  font-family: inherit;

  cursor: pointer;

  box-shadow:
    0 10px 30px
    rgba(15, 23, 42, 0.06);
}

.tenant-stat-card:hover {
  transform: translateY(-2px);

  box-shadow:
    0 14px 35px
    rgba(15, 23, 42, 0.10);
}

.tenant-stat-icon {
  width: 65px;

  height: 65px;

  flex-shrink: 0;

  border-radius: 17px;

  background: #eef2ff;

  display: flex;

  align-items: center;

  justify-content: center;

  font-size: 29px;
}

.tenant-stat-card span {
  display: block;

  color: #64748b;

  font-size: 14px;

  margin-bottom: 6px;
}

.tenant-stat-card strong {
  display: block;

  color: #111827;

  font-size: 31px;
}


/* =====================================================
   RECENT REQUESTS
===================================================== */

.tenant-section {
  margin-bottom: 40px;
}

.tenant-section-heading {
  display: flex;

  justify-content: space-between;

  align-items: flex-end;

  gap: 20px;

  margin-bottom: 18px;
}

.tenant-section-heading span {
  color: #5146e5;

  font-size: 12px;

  font-weight: 800;

  letter-spacing: 3px;
}

.tenant-section-heading h2 {
  margin: 6px 0 0;

  font-size: 30px;
}

.tenant-section-heading button {
  border: none;

  background: transparent;

  color: #111827;

  font-size: 14px;

  font-weight: 700;

  cursor: pointer;
}

.tenant-recent-card {
  background: white;

  border-radius: 18px;

  padding: 15px 22px;

  box-shadow:
    0 10px 30px
    rgba(15, 23, 42, 0.05);
}

.tenant-table-wrapper {
  width: 100%;

  overflow-x: auto;
}

.tenant-table {
  width: 100%;

  border-collapse: collapse;
}

.tenant-table th {
  text-align: left;

  padding: 15px 12px;

  color: #64748b;

  font-size: 13px;

  border-bottom: 1px solid #e5e7eb;
}

.tenant-table td {
  padding: 18px 12px;

  border-bottom:
    1px solid #eef0f4;

  color: #64748b;

  font-size: 13px;
}

.tenant-table td strong {
  color: #111827;

  font-size: 14px;
}

.tenant-status {
  display: inline-flex;

  align-items: center;

  justify-content: center;

  min-width: 80px;

  padding: 7px 11px;

  border-radius: 18px;

  font-size: 11px;

  font-weight: 700;

  text-transform: capitalize;
}

.tenant-status.pending {
  background: #fff7ed;

  color: #c2410c;
}

.tenant-status.approved,
.tenant-status.accepted,
.tenant-status.confirmed {
  background: #dcfce7;

  color: #15803d;
}

.tenant-status.rejected,
.tenant-status.cancelled {
  background: #fee2e2;

  color: #dc2626;
}

.tenant-no-data {
  padding: 55px 20px;

  text-align: center;

  color: #64748b;

  font-size: 15px;
}


/* =====================================================
   LOADING
===================================================== */

.tenant-loading {
  min-height: 100vh;

  background: #f4f7fc;

  display: flex;

  flex-direction: column;

  align-items: center;

  justify-content: center;
}

.tenant-loading p {
  color: #64748b;
}

.tenant-spinner {
  width: 45px;

  height: 45px;

  border: 4px solid #e5e7eb;

  border-top-color: #111827;

  border-radius: 50%;

  animation:
    tenant-spin
    0.8s linear infinite;
}

@keyframes tenant-spin {
  to {
    transform: rotate(360deg);
  }
}


/* =====================================================
   RESPONSIVE
===================================================== */

@media (max-width: 1150px) {

  .tenant-sidebar {
    width: 250px;
  }

  .tenant-main {
    padding: 30px;
  }

  .tenant-stats {
    grid-template-columns:
      repeat(2, 1fr);
  }

}

@media (max-width: 800px) {

  .tenant-layout {
    display: block;
  }

  .tenant-sidebar {
    position: relative;

    width: 100%;

    min-height: auto;
  }

  .tenant-nav {
    display: grid;

    grid-template-columns:
      repeat(2, 1fr);
  }

  .tenant-main {
    padding: 25px 18px;
  }

}

@media (max-width: 600px) {

  .tenant-stats {
    grid-template-columns: 1fr;
  }

  .tenant-nav {
    grid-template-columns: 1fr;
  }

  .tenant-header h1 {
    font-size: 35px;
  }

}
`;

export default TenantDashboard;