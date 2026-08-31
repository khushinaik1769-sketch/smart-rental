import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
function OwnerDashboard() {
  const navigate = useNavigate();

  const [stats, setStats] = useState({
    totalProperties: 0,
    activeListings: 0,
    rentalRequests: 0,
    bookedVisits: 0,
    pendingRequests: 0,
    upcomingVisits: 0,
  });

  const [properties, setProperties] = useState([]);
  const [owner, setOwner] = useState(null);
  const [loading, setLoading] = useState(true);

  // FETCH OWNER DASHBOARD


  useEffect(() => {
    fetchOwnerDashboard();
  }, []);

  const fetchOwnerDashboard = async () => {
    try {
      setLoading(true);

      const token =
    localStorage.getItem("token");

   if (!token) {
    navigate("/login");
    return;
      }


      // OWNER FROM LOCAL STORAG
    
      const storedUser =
        localStorage.getItem("user");

      if (storedUser) {
        try {
          setOwner(
            JSON.parse(storedUser)
          );
        } catch (error) {
          console.error(
            "Owner user parse error:",
            error
          );
        }
      }


      // OWNER DASHBOARD API
      const response = await fetch(
        "http://localhost:5000/api/owner/dashboard",
        {
       method: "GET",
          headers: {
     Authorization:
         `Bearer ${token}`,

            "Content-Type":
          "application/json",
          },
        }
      );

      const data =
        await response.json();
      console.log(
        "Owner Dashboard Response:",
        data
      );

      if (
        !response.ok ||
        !data.success
      ) {
        throw new Error(
          data.message ||
            "Failed to load dashboard"
        );
      }

      
      // OWNER PROFILE
  
      if (data.owner) {
        setOwner(data.owner);

        localStorage.setItem(
          "user",
          JSON.stringify(data.owner)
        );
      }

      // ================================================
      // ACTUAL STATS
      // ================================================

      setStats({
        totalProperties:
          Number(
            data.stats?.totalProperties
          ) || 0,

        activeListings:
          Number(
            data.stats?.activeListings
          ) || 0,

        rentalRequests:
          Number(
            data.stats?.rentalRequests
          ) || 0,

        bookedVisits:
          Number(
            data.stats?.bookedVisits
          ) || 0,

        pendingRequests:
          Number(
            data.stats?.pendingRequests
          ) || 0,

        upcomingVisits:
          Number(
            data.stats?.upcomingVisits
          ) || 0,
      });

      // ================================================
      // ACTUAL OWNER PROPERTIES
      // ================================================

      setProperties(
        data.properties || []
      );

    } catch (error) {
      console.error(
        "Owner Dashboard Error:",
        error
      );

      if (
        error.response?.status === 401 ||
        error.response?.status === 403
      ) {
        localStorage.removeItem(
          "token"
        );

        localStorage.removeItem(
          "user"
        );

        navigate("/login");
      }
    } finally {
      setLoading(false);
    }
  };

  // =====================================================
  // LOGOUT
  // =====================================================

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");
  };

  // =====================================================
  // OWNER NAME
  // =====================================================

  const ownerName =
    owner?.name || "Owner";

  // =====================================================
  // PAGE
  // =====================================================

  return (
    <>
      <style>{ownerCSS}</style>

      <div className="owner-layout">

        {/* =================================================
            SIDEBAR
        ================================================= */}

        <aside className="owner-sidebar">

          {/* LOGO */}

          <div className="owner-logo">

            <span>
              🏠
            </span>

            <strong>
              RentEasy
            </strong>

          </div>


          {/* OWNER PROFILE */}

          <div className="owner-sidebar-profile">

            <div className="owner-profile-label">
              OWNER PROFILE
            </div>

            <button
              type="button"
              className="owner-profile-card"
              onClick={() =>
                navigate("/profile")
              }
              title="Open Profile"
            >

              <div className="owner-profile-avatar">
                👤
              </div>

              <div className="owner-profile-info">

                <strong>
                  {ownerName}
                </strong>

                <span>
                  {owner?.email ||
                    "Email not available"}
                </span>

                <span>
                  📞{" "}
                  {owner?.phone ||
                    "Phone not available"}
                </span>

              </div>

              <span className="owner-profile-arrow">
                →
              </span>

            </button>

          </div>


          {/* OWNER PANEL */}

          <div className="owner-panel-label">
            OWNER PANEL
          </div>


          <nav className="owner-nav">

            {/* DASHBOARD */}

            <button
              type="button"
              className="owner-nav-item active"
              onClick={() =>
                navigate(
                  "/owner/dashboard"
                )
              }
            >
              <span>📊</span>
              Dashboard
            </button>


            {/* MY PROPERTIES */}

            <button
              type="button"
              className="owner-nav-item"
              onClick={() =>
                navigate(
                  "/owner/properties"
                )
              }
            >
              <span>🏠</span>
              My Properties
            </button>


            {/* ADD PROPERTY */}

            <button
              type="button"
              className="owner-nav-item"
              onClick={() =>
                navigate(
                  "/owner/add-property"
                )
              }
            >
              <span>➕</span>
              Add Property
            </button>


            {/* REQUESTS */}

            <button
              type="button"
              className="owner-nav-item"
              onClick={() =>
                navigate(
                  "/owner/requests"
                )
              }
            >
              <span>📋</span>
              Booking Requests
            </button>


            {/* PROFILE */}

            <button
              type="button"
              className="owner-nav-item"
              onClick={() =>
                navigate("/profile")
              }
            >
              <span>👤</span>
              My Profile
            </button>

          </nav>


          {/* ADD PROPERTY */}

          <button
            type="button"
            className="owner-add-property-btn"
            onClick={() =>
              navigate(
                "/owner/add-property"
              )
            }
          >
            ➕ Add Property
          </button>


          {/* LOGOUT */}

          <button
            type="button"
            className="owner-logout"
            onClick={handleLogout}
          >
            🚪 Logout
          </button>

        </aside>


        {/* =================================================
            MAIN CONTENT
        ================================================= */}

        <main className="owner-main">

          {/* HEADER */}

          <header className="owner-header">

            <div>

              <span className="owner-heading-label">
                OWNER DASHBOARD
              </span>

              <h1>
                Welcome back,{" "}
                {ownerName} 👋
              </h1>

              <p>
                Manage your rental
                properties and requests.
              </p>

            </div>

          </header>


          {/* =================================================
              STATS
          ================================================= */}

          <section className="owner-stats">

            {/* TOTAL PROPERTIES */}

            <button
              type="button"
              className="owner-stat-card"
              onClick={() =>
                navigate(
                  "/owner/properties"
                )
              }
            >

              <div className="owner-stat-icon">
                🏠
              </div>

              <div>

                <span>
                  Total Properties
                </span>

                <strong>
                  {loading
                    ? "..."
                    : stats.totalProperties}
                </strong>

              </div>

            </button>


            {/* ACTIVE LISTINGS */}

            <button
              type="button"
              className="owner-stat-card"
              onClick={() =>
                navigate(
                  "/owner/properties"
                )
              }
            >

              <div className="owner-stat-icon">
                ✓
              </div>

              <div>

                <span>
                  Active Listings
                </span>

                <strong>
                  {loading
                    ? "..."
                    : stats.activeListings}
                </strong>

              </div>

            </button>


            {/* RENTAL REQUESTS */}

            <button
              type="button"
              className="owner-stat-card"
              onClick={() =>
                navigate(
                  "/owner/requests"
                )
              }
            >

              <div className="owner-stat-icon">
                📩
              </div>

              <div>

                <span>
                  Rental Requests
                </span>

                <strong>
                  {loading
                    ? "..."
                    : stats.rentalRequests}
                </strong>

              </div>

            </button>


            {/* BOOKED VISITS */}

            <button
              type="button"
              className="owner-stat-card"
              onClick={() =>
                navigate(
                  "/owner/requests"
                )
              }
            >

              <div className="owner-stat-icon">
                📅
              </div>

              <div>

                <span>
                  Booked Visits
                </span>

                <strong>
                  {loading
                    ? "..."
                    : stats.bookedVisits}
                </strong>

              </div>

            </button>

          </section>


          {/* =================================================
              MY PROPERTIES
          ================================================= */}

          <section className="owner-properties-card">

            <div className="owner-card-header">

              <div>

                <span>
                  PROPERTY MANAGEMENT
                </span>

                <h2>
                  My Properties
                </h2>

                <p>
                  Recently added rental
                  properties.
                </p>

              </div>


              <button
                type="button"
                onClick={() =>
                  navigate(
                    "/owner/properties"
                  )
                }
              >
                View All →
              </button>

            </div>


            {/* PROPERTIES */}

            <div className="owner-properties-list">

              {loading ? (

                <div className="owner-empty">
                  Loading properties...
                </div>

              ) : properties.length ===
                0 ? (

                <div className="owner-empty">

                  <div className="owner-empty-icon">
                    🏠
                  </div>

                  <h3>
                    No Properties Added
                  </h3>

                  <p>
                    You haven't added any
                    rental property yet.
                  </p>

                  <button
                    type="button"
                    onClick={() =>
                      navigate(
                        "/owner/add-property"
                      )
                    }
                  >
                    ➕ Add Property
                  </button>

                </div>

              ) : (

                properties.map(
                  (property) => (

                    <div
                      className="owner-property-row"
                      key={
                        property._id
                      }
                    >

                      {/* ICON */}

                      <div className="owner-property-icon">
                        🏠
                      </div>


                      {/* INFO */}

                      <div className="owner-property-info">

                        <h3>
                          {property.title ||
                            "Property"}
                        </h3>

                        <span>
                          📍{" "}
                   {property.location ||
                            property.city ||
                      "-"}
                        </span>

                      </div>

                      {/* RENT */}

                <div className="owner-property-rent">

                        <strong>
                          ₹
                   {Number(
                            property.rent ||
                       0
                          ).toLocaleString(
                            "en-IN"
                     )}
                        </strong>

                        <small>
      
                        </small>

                      </div>


               {/* STATUS */}

                      <div
                  className={`owner-property-status ${
                    String(
                   property.status ||
                              ""
                     ).toLowerCase()
                        }`}
                  >
                   {property.status ||
                          "Pending"}
               </div>


                      {/* REQUESTS */}

                      <div className="owner-property-requests">

                   <strong>
                    {property.requests ||
                      0}
                    </strong>

                   <span>
                   Requests
                        </span>

             </div>
                </div>
              )           )

              )}

         </div>

      </section>

     </main>

      </div>
  </>
  );
}


// =========================================================
// OWNER CSS
// =========================================================

const ownerCSS = `

* {
  box-sizing: border-box;
}

.owner-layout {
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

.owner-sidebar {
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

.owner-logo {
  display: flex;

  align-items: center;

  gap: 10px;

  padding: 0 10px;

  margin-bottom: 24px;

  font-size: 24px;
}

.owner-logo span {
  font-size: 28px;
}


/* =====================================================
   OWNER PROFILE
===================================================== */

.owner-sidebar-profile {
  margin-bottom: 25px;
}

.owner-profile-label {
  color: #a5b4fc;

  font-size: 11px;

  font-weight: 800;

  letter-spacing: 2px;

  margin: 0 8px 10px;
}

.owner-profile-card {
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

.owner-profile-card:hover {
  background: #293548;

  border-color: #4b5563;
}

.owner-profile-avatar {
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

.owner-profile-info {
  min-width: 0;

  flex: 1;

  display: flex;

  flex-direction: column;

  gap: 4px;
}

.owner-profile-info strong {
  font-size: 14px;

  white-space: nowrap;

  overflow: hidden;

  text-overflow: ellipsis;
}

.owner-profile-info span {
  color: #9ca3af;

  font-size: 11px;

  white-space: nowrap;

  overflow: hidden;

  text-overflow: ellipsis;
}

.owner-profile-arrow {
  margin-left: auto;

  color: #cbd5e1;

  font-size: 20px;

  font-weight: 700;
}


/* =====================================================
   OWNER PANEL
===================================================== */

.owner-panel-label {
  color: #9ca3af;

  font-size: 11px;

  font-weight: 800;

  letter-spacing: 2px;

  margin: 0 10px 12px;
}

.owner-nav {
  display: flex;

  flex-direction: column;

  gap: 7px;
}

.owner-nav-item {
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

.owner-nav-item:hover {
  background: #1f2937;

  color: white;
}

.owner-nav-item.active {
  background: #374151;

  color: white;
}

.owner-nav-item span:first-child {
  width: 28px;

  text-align: center;

  font-size: 20px;
}


/* =====================================================
   ADD PROPERTY
===================================================== */

.owner-add-property-btn {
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

.owner-logout {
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

.owner-logout:hover {
  background: #1f2937;

  color: white;
}


/* =====================================================
   MAIN
===================================================== */

.owner-main {
  flex: 1;

  min-width: 0;

  padding: 42px;
}


/* =====================================================
   HEADER
===================================================== */

.owner-header {
  margin-bottom: 35px;
}

.owner-heading-label {
  color: #5146e5;

  font-size: 13px;

  font-weight: 800;

  letter-spacing: 4px;
}

.owner-header h1 {
  margin: 8px 0 4px;

  font-size: 46px;

  line-height: 1.1;
}

.owner-header p {
  margin: 0;

  color: #64748b;

  font-size: 17px;
}


/* =====================================================
   STATS
===================================================== */

.owner-stats {
  display: grid;

  grid-template-columns:
    repeat(4, 1fr);

  gap: 22px;

  margin-bottom: 40px;
}

.owner-stat-card {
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

.owner-stat-card:hover {
  transform: translateY(-2px);

  box-shadow:
    0 14px 35px
    rgba(15, 23, 42, 0.10);
}

.owner-stat-icon {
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

.owner-stat-card span {
  display: block;

  color: #64748b;

  font-size: 14px;

  margin-bottom: 6px;
}

.owner-stat-card strong {
  display: block;

  color: #111827;

  font-size: 31px;
}


/* =====================================================
   MY PROPERTIES
===================================================== */

.owner-properties-card {
  width: 100%;

  background: white;

  border-radius: 18px;

  padding: 28px;

  box-shadow:
    0 10px 30px
    rgba(15, 23, 42, 0.05);
}

.owner-card-header {
  display: flex;

  justify-content: space-between;

  align-items: flex-end;

  gap: 20px;

  padding-bottom: 18px;

  border-bottom: 1px solid #e5e7eb;
}

.owner-card-header span {
  color: #5146e5;

  font-size: 12px;

  font-weight: 800;

  letter-spacing: 2px;
}

.owner-card-header h2 {
  margin: 6px 0 3px;

  font-size: 30px;
}

.owner-card-header p {
  margin: 0;

  color: #64748b;

  font-size: 13px;
}

.owner-card-header button {
  border: none;

  background: transparent;

  color: #5146e5;

  font-size: 14px;

  font-weight: 700;

  cursor: pointer;
}


/* =====================================================
   PROPERTY LIST
===================================================== */

.owner-properties-list {
  width: 100%;
}

.owner-property-row {
  min-height: 105px;

  display: grid;

  grid-template-columns:
    58px
    minmax(180px, 1fr)
    150px
    110px
    80px;

  align-items: center;

  gap: 18px;

  border-bottom:
    1px solid #eef0f4;
}

.owner-property-row:last-child {
  border-bottom: none;
}

.owner-property-icon {
  width: 50px;

  height: 50px;

  border-radius: 13px;

  background: #f8fafc;

  display: flex;

  align-items: center;

  justify-content: center;

  font-size: 24px;
}

.owner-property-info {
  min-width: 0;
}

.owner-property-info h3 {
  margin: 0 0 6px;

  font-size: 15px;
}

.owner-property-info span {
  color: #64748b;

  font-size: 12px;
}

.owner-property-rent strong {
  font-size: 15px;
}

.owner-property-rent small {
  color: #64748b;

  font-size: 11px;
}

.owner-property-status {
  width: fit-content;

  padding: 7px 10px;

  border-radius: 18px;

  background: #fff7ed;

  color: #c2410c;

  font-size: 11px;

  font-weight: 700;

  text-transform: capitalize;
}

.owner-property-status.active,
.owner-property-status.available {
  background: #dcfce7;

  color: #15803d;
}

.owner-property-status.rented {
  background: #fee2e2;

  color: #dc2626;
}

.owner-property-status.pending {
  background: #fff7ed;

  color: #c2410c;
}

.owner-property-requests {
  display: flex;

  flex-direction: column;

  gap: 3px;

  text-align: center;
}

.owner-property-requests strong {
  font-size: 17px;
}

.owner-property-requests span {
  color: #64748b;

  font-size: 10px;
}


/* =====================================================
   EMPTY PROPERTY
===================================================== */

.owner-empty {
  padding: 65px 20px;

  text-align: center;

  color: #64748b;
}

.owner-empty-icon {
  font-size: 45px;

  margin-bottom: 8px;
}

.owner-empty h3 {
  margin: 5px 0;

  color: #111827;

  font-size: 20px;
}

.owner-empty p {
  margin: 0 0 18px;

  color: #64748b;
}

.owner-empty button {
  border: none;

  background: #111827;

  color: white;

  padding: 12px 20px;

  border-radius: 9px;

  font-weight: 700;

  cursor: pointer;
}


/* =====================================================
   LOADING
===================================================== */

.owner-empty {
  min-height: 120px;

  display: flex;

  flex-direction: column;

  align-items: center;

  justify-content: center;
}


/* =====================================================
   RESPONSIVE
===================================================== */

@media (max-width: 1200px) {

  .owner-sidebar {
    width: 250px;
  }

  .owner-main {
    padding: 30px;
  }

  .owner-stats {
    grid-template-columns:
      repeat(2, 1fr);
  }

  .owner-property-row {
    grid-template-columns:
      55px
      1fr
      130px;
  }

  .owner-property-status,
  .owner-property-requests {
    display: none;
  }

}

@media (max-width: 800px) {

  .owner-layout {
    display: block;
  }

  .owner-sidebar {
    position: relative;

    width: 100%;

    min-height: auto;
  }

  .owner-nav {
    display: grid;

    grid-template-columns:
      repeat(2, 1fr);
  }

  .owner-main {
    padding: 25px 18px;
  }

}

@media (max-width: 600px) {

  .owner-stats {
    grid-template-columns: 1fr;
  }

  .owner-nav {
    grid-template-columns: 1fr;
  }

  .owner-header h1 {
    font-size: 35px;
  }

  .owner-properties-card {
    padding: 18px;
  }

  .owner-property-row {
    grid-template-columns:
      50px
      1fr;
    gap: 10px;
    padding: 16px 0;
  }

  .owner-property-rent {
    grid-column: 2;
  }

}

`;

export default OwnerDashboard;