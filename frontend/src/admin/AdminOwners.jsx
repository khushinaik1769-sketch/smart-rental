import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  getAllUsers,
  getAllAdminProperties,
} from "../services/api";

function AdminOwners() {
  const navigate = useNavigate();

  const [owners, setOwners] = useState([]);
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadOwners();
  }, []);

  const loadOwners = async () => {
    try {
      setLoading(true);

      const [usersResponse, propertiesResponse] =
        await Promise.all([
          getAllUsers(),
          getAllAdminProperties(),
        ]);

      const allUsers =
        usersResponse.data?.users || [];
      const allProperties =
        propertiesResponse.data?.properties || [];
      const ownerUsers = allUsers.filter(
        (user) => user.role === "owner"
      );
      setOwners(ownerUsers);
      setProperties(allProperties);
    } catch (error) {
      console.error(
        "Admin Owners Error:",
        error
      );

      alert(
        error.response?.data?.message ||
          "Unable to load owners"
      );
    } finally {
      setLoading(false);
    }
  };
  const searchText = search
    .toLowerCase()
    .trim();

  const filteredOwners = useMemo(() => {
    return owners.filter((owner) => {
      const text = `
        ${owner.name || ""}
        ${owner.email || ""}
        ${owner.phone || ""}
        ${owner.role || ""}
      `.toLowerCase();

      return text.includes(searchText);
    });
  }, [owners, searchText]);

  const getOwnerProperties = (ownerId) => {
    return properties.filter((property) => {
      const propertyOwner =
        property.owner?._id ||
        property.owner?.id ||
        property.owner;

      return (
        propertyOwner &&
        String(propertyOwner) === String(ownerId)
      );
    });
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");
  };

  if (loading) {
    return (
      <>
        <style>{ownerCSS}</style>

        <div className="owners-loading">
          <div className="owners-spinner"></div>
          <h2>
     Loading Owners...
          </h2>
          <p>
      Fetching actual owner information.
          </p>
        </div>
      </>
    );
  }
  return (
    <>
      <style>{ownerCSS}</style>
      <div className="owners-layout">
        {/* SIDEBAR */}
        <aside className="owners-sidebar">
          <div className="owners-logo">
            <span>🏠</span>
            <strong>
              RentEasy
            </strong>
          </div>

          <div className="owners-panel-label">
            ADMIN PANEL
          </div>

          <nav className="owners-nav">

            <Link
              to="/admin/dashboard"
              className="owners-nav-item"
            >
              📊 Dashboard
            </Link>

            <Link
              to="/admin/users"
              className="owners-nav-item"
            >
              👥 Manage Users
            </Link>

            <Link
              to="/admin/properties"
              className="owners-nav-item"
            >
              🏠 Manage Properties
            </Link>

            <Link
              to="/admin/bookings"
              className="owners-nav-item"
            >
              📅 Manage Bookings
            </Link>

            <button
              type="button"
              className="owners-nav-item owners-active"
              onClick={() =>
                navigate("/admin/owners")
              }
            >
              🏢 Manage Owners
            </button>

          </nav>

          <button
            type="button"
            className="owners-add-property"
            onClick={() =>
              navigate(
                "/owner/add-property"
              )
            }
          >
            ➕ Add Property
          </button>

          <button
            type="button"
            className="owners-logout"
            onClick={handleLogout}
          >
            🚪 Logout
          </button>
        </aside>

        {/* MAIN */}
        <main className="owners-main">
          <header className="owners-header">
            <div>
              <span className="owners-label">
       OWNER MANAGEMENT
              </span>
              <h1>
       Manage Owners
              </h1>

              <p>
      View actual owner information
       and their properties.
              </p>
            </div>
            <div className="owners-count-card">
              <span>
          Total Owners
              </span>

              <strong>
                {owners.length}
              </strong>
            </div>

          </header>


          {/* SEARCH */}
          <div className="owners-search">

            <span>
              🔍
            </span>

            <input
              type="text"
              placeholder="Search owner name, email, phone..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
            />

            {search && (
              <button
                type="button"
                onClick={() =>
                  setSearch("")
                }
              >
                ✕
              </button>
            )}

          </div>

          {/* OWNER LIST */}
          <section className="owners-card">

            <div className="owners-card-header">

              <div>
          <span>
            ACTUAL OWNER DATA
                </span>

           <h2>
             All Owners
             </h2>
         </div>

              <strong>
          {filteredOwners.length}
            {" "}Owners
           </strong>
            </div>


            <div className="owners-grid">
              {filteredOwners.map((owner) => {
            const ownerProperties =
             getOwnerProperties(
              owner._id
                  );
                return (
                  <article
                    className="owner-detail-card"
                    key={owner._id}
                  >

          <div className="owner-card-top">
             <div className="owner-avatar">
                 👤
                      </div>
            <div className="owner-main-info">

                        <h3>
                          {owner.name ||
                            "Owner"}
                        </h3>
                <span className="owner-role">
                   PROPERTY OWNER
                        </span>
                      </div>
                    </div>
                    <div className="owner-info-list">
                      <div className="owner-info-row">
                <span>
                  📧 Email
                   </span>
                        <strong>
                  {owner.email ||
                    "Not available"}
                        </strong>
                      </div>
                      <div className="owner-info-row">
                <span>
                   📱 Phone
              </span>
                  <strong>
                   {owner.phone ||
                            "Not available"}
                        </strong>
                      </div>


                      <div className="owner-info-row">
                        <span>
                          ✅ Email Verified
                        </span>

                        <strong>
                          {owner.isEmailVerified
                            ? "Verified"
                            : "Not Verified"}
                        </strong>
                      </div>


                      <div className="owner-info-row">
                        <span>
                          🏠 Properties
                        </span>

                        <strong>
                          {ownerProperties.length}
                        </strong>
                      </div>

                    </div>


                    {/* PROPERTY SUMMARY */}
                    <div className="owner-properties-summary">

                      <div className="owner-summary-heading">
                        <strong>
                          Owner Properties
                        </strong>

                        <span>
                          {ownerProperties.length}
                        </span>
                      </div>

           {ownerProperties.length === 0 ? (
        <p className="owner-no-properties">
            No properties added.
      </p>
          ) : (
        <div className="owner-property-list">

          {ownerProperties
          .slice(0, 3)
            .map((property) => (
       <div
              key={
             property._id
             }
           className="owner-property-item"
                  >
              <span>
        🏠
      </span>
 <div>
    <strong>
          {property.title ||
      "Property"}
  </strong>

               <small>
             {property.city ||
            property.location ||
                  "-"}
         </small>
          </div>
            </div>
          ))}

        </div>
        )}
           </div>
      </article>
                );
              })}

            </div>


            {filteredOwners.length === 0 && (
              <div className="owners-empty">
                No owners found.
              </div>
            )}

          </section>

        </main>
      </div>
    </>
  );
}

const ownerCSS = `

* {
  box-sizing: border-box;
}

.owners-layout {
  min-height: 100vh;

  display: flex;

  background: #f4f7fc;

  color: #111827;

  font-family:
    Arial,
    Helvetica,
    sans-serif;
}

.owners-sidebar {
  width: 255px;

  min-height: 100vh;

  background: #111827;

  color: white;

  padding: 25px 18px;

  display: flex;

  flex-direction: column;

  position: sticky;

  top: 0;
}

.owners-logo {
  display: flex;

  align-items: center;

  gap: 10px;

  font-size: 23px;

  margin-bottom: 30px;
}

.owners-logo span {
  font-size: 28px;
}

.owners-panel-label {
  color: #9ca3af;

  font-size: 11px;

  font-weight: 800;

  letter-spacing: 2px;

  margin: 0 8px 12px;
}

.owners-nav {
  display: flex;

  flex-direction: column;

  gap: 7px;
}

.owners-nav-item {
  width: 100%;

  border: none;

  background: transparent;

  color: #d1d5db;

  text-decoration: none;

  padding: 13px 14px;

  border-radius: 9px;

  display: flex;

  align-items: center;

  gap: 10px;

  font-size: 14px;

  font-weight: 600;

  text-align: left;

  cursor: pointer;
}

.owners-nav-item:hover {
  background: #1f2937;

  color: #fff;
}

.owners-active {
  background: #374151;

  color: #fff;
}

.owners-add-property {
  border: none;

  background: #fff;

  color: #111827;

  padding: 13px;

  border-radius: 9px;

  margin-top: 25px;

  font-weight: 700;

  cursor: pointer;
}

.owners-logout {
  margin-top: auto;

  border: 1px solid #374151;

  background: transparent;

  color: #fff;

  padding: 12px;

  border-radius: 9px;

  font-weight: 700;

  cursor: pointer;
}

.owners-main {
  flex: 1;

  min-width: 0;

  padding: 40px;
}

.owners-header {
  display: flex;

  align-items: center;

  justify-content: space-between;

  gap: 25px;

  margin-bottom: 25px;
}

.owners-label {
  color: #5146e5;

  font-size: 13px;

  font-weight: 800;

  letter-spacing: 3px;
}

.owners-header h1 {
  margin: 7px 0 4px;

  font-size: 42px;
}

.owners-header p {
  margin: 0;

  color: #64748b;

  font-size: 17px;
}

.owners-count-card {
  min-width: 180px;

  background: #111827;

  color: white;

  border-radius: 17px;

  padding: 20px 24px;

  text-align: center;
}

.owners-count-card span {
  display: block;

  color: #cbd5e1;

  font-size: 13px;
}

.owners-count-card strong {
  display: block;

  margin-top: 5px;

  font-size: 34px;
}

.owners-search {
  background: #fff;

  border-radius: 14px;

  min-height: 68px;

  padding: 0 18px;

  display: flex;

  align-items: center;

  gap: 12px;

  margin-bottom: 28px;

  box-shadow:
    0 7px 24px rgba(15, 23, 42, 0.05);
}

.owners-search span {
  font-size: 22px;
}

.owners-search input {
  flex: 1;

  border: none;

  outline: none;

  font-size: 16px;

  background: transparent;
}

.owners-search button {
  border: none;

  background: #eef2f7;

  width: 34px;

  height: 34px;

  border-radius: 50%;

  cursor: pointer;
}

.owners-card {
  background: #fff;

  border-radius: 20px;

  padding: 30px;

  box-shadow:
    0 8px 25px rgba(15, 23, 42, 0.05);
}

.owners-card-header {
  display: flex;

  align-items: flex-end;

  justify-content: space-between;

  gap: 20px;

  margin-bottom: 25px;
}

.owners-card-header span {
  color: #5146e5;

  font-size: 12px;

  font-weight: 800;

  letter-spacing: 2px;
}

.owners-card-header h2 {
  margin: 5px 0 0;

  font-size: 30px;
}

.owners-card-header > strong {
  font-size: 18px;
}

.owners-grid {
  display: grid;

  grid-template-columns:
    repeat(2, minmax(0, 1fr));

  gap: 20px;
}

.owner-detail-card {
  border: 1px solid #e5e7eb;

  border-radius: 17px;

  padding: 22px;

  background: #f8fafc;
}

.owner-card-top {
  display: flex;

  align-items: center;

  gap: 13px;

  padding-bottom: 18px;

  border-bottom: 1px solid #e5e7eb;
}

.owner-avatar {
  width: 55px;
  height: 55px;

  border-radius: 50%;

  background: #eef2ff;

  display: flex;

  align-items: center;

  justify-content: center;

  font-size: 25px;
}

.owner-main-info h3 {
  margin: 0 0 5px;

  font-size: 19px;
}

.owner-role {
  color: #5146e5;

  font-size: 11px;

  font-weight: 800;

  letter-spacing: 1.5px;
}

.owner-info-list {
  margin-top: 18px;

  display: flex;

  flex-direction: column;

  gap: 11px;
}

.owner-info-row {
  display: flex;

  justify-content: space-between;

  align-items: center;

  gap: 15px;

  font-size: 13px;
}

.owner-info-row span {
  color: #64748b;
}

.owner-info-row strong {
  text-align: right;

  word-break: break-word;
}

.owner-properties-summary {
  margin-top: 20px;

  padding-top: 18px;

  border-top: 1px solid #e5e7eb;
}

.owner-summary-heading {
  display: flex;

  justify-content: space-between;

  align-items: center;

  margin-bottom: 10px;
}

.owner-summary-heading span {
  background: #111827;

  color: white;

  min-width: 28px;

  height: 28px;

  border-radius: 50%;

  display: flex;

  align-items: center;

  justify-content: center;

  font-size: 12px;

  font-weight: 700;
}

.owner-property-list {
  display: flex;

  flex-direction: column;

  gap: 8px;
}

.owner-property-item {
  display: flex;

  align-items: center;

  gap: 10px;

  padding: 9px 10px;

  background: white;

  border-radius: 9px;
}

.owner-property-item > span {
  font-size: 18px;
}

.owner-property-item div {
  display: flex;

  flex-direction: column;

  gap: 2px;
}

.owner-property-item strong {
  font-size: 13px;
}

.owner-property-item small {
  color: #64748b;

  font-size: 11px;
}

.owner-no-properties {
  margin: 0;

  color: #64748b;

  font-size: 13px;
}

.owners-empty {
  text-align: center;

  padding: 55px 20px;

  color: #64748b;
}

.owners-loading {
  min-height: 100vh;

  background: #f4f7fc;

  display: flex;

  flex-direction: column;

  align-items: center;

  justify-content: center;
}

.owners-loading p {
  color: #64748b;
}

.owners-spinner {
  width: 44px;

  height: 44px;

  border: 4px solid #e5e7eb;

  border-top-color: #111827;

  border-radius: 50%;

  animation:
    owners-spin
    0.8s linear infinite;
}

@keyframes owners-spin {
  to {
    transform: rotate(360deg);
  }
}

@media (max-width: 1000px) {

  .owners-sidebar {
    width: 220px;
  }

  .owners-main {
    padding: 30px 20px;
  }

  .owners-grid {
    grid-template-columns: 1fr;
  }

}

@media (max-width: 700px) {

  .owners-layout {
    display: block;
  }

  .owners-sidebar {
    position: relative;

    width: 100%;

    min-height: auto;
  }

  .owners-main {
    padding: 20px 14px;
  }

  .owners-header {
    flex-direction: column;

    align-items: flex-start;
  }

  .owners-count-card {
    width: 100%;
  }

  .owners-card {
    padding: 18px;
  }

}

`;

export default AdminOwners;