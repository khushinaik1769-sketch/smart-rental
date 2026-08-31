import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  getAllAdminBookings,
  updateAdminBookingStatus,
  deleteAdminBooking,
} from "../services/api";

function ManageBookings() {
  const navigate = useNavigate();

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

//load booking
  useEffect(() => {
    loadBookings();
  }, []);

  const loadBookings = async () => {
    try {
      setLoading(true);

      const response =
        await getAllAdminBookings();

      setBookings(
        response.data?.bookings || []
      );
    } catch (error) {
      console.error(
        "Manage Bookings Error:",
        error
      );

      alert(
        error.response?.data?.message ||
          "Unable to load bookings"
      );
    } finally {
      setLoading(false);
    }
  };
//update statuas 

  const updateStatus = async (
    bookingId,
    status
  ) => {
    try {
      await updateAdminBookingStatus(
        bookingId,
        status
      );

      alert(
        `Booking ${status} successfully!`
      );

      await loadBookings();
    } catch (error) {
      console.error(
        "Update Booking Error:",
        error
      );

      alert(
        error.response?.data?.message ||
          `Unable to ${status} booking`
      );
    }
  };
  //deleted booking 
  const deleteBooking = async (
    bookingId
  ) => {
    const confirmed =
      window.confirm(
        "Are you sure you want to delete this booking?"
      );

    if (!confirmed) {
      return;
    }

    try {
      await deleteAdminBooking(
        bookingId
      );

      alert(
        "Booking deleted successfully!"
      );

      await loadBookings();
    } catch (error) {
      console.error(
        "Delete Booking Error:",
        error
      );

      alert(
        error.response?.data?.message ||
          "Unable to delete booking"
      );
    }
  };

//search
  const searchText =
    search.toLowerCase().trim();
  const filteredBookings =
    bookings.filter((booking) => {
      const text = `
        ${booking.property?.title || ""}
        ${booking.property?.city || ""}
        ${booking.tenant?.name || ""}
        ${booking.tenant?.email || ""}
        ${booking.tenant?.phone || ""}
        ${booking.owner?.name || ""}
        ${booking.owner?.email || ""}
        ${booking.owner?.phone || ""}
        ${booking.status || ""}
        ${booking.bookingType || ""}
      `.toLowerCase();
      return text.includes(searchText);
    });
//loading 
  if (loading) {
    return (
      <>
        <style>{bookingCSS}</style>
        <div className="mb-loading">
          <div className="mb-spinner"></div>
          <h2>
            Loading Bookings...
          </h2>
          <p>
            Please wait...
          </p>
        </div>
      </>
    );
  }
//main page 
  return (
    <>
      <style>{bookingCSS}</style>
      <div className="mb-page">
        {/*sidebar*/}
        <aside className="mb-sidebar">
          <div className="mb-logo">
            <span>🏠</span>
            <strong>
              RentEasy
            </strong>
          </div>
          <div className="mb-panel-title">
            ADMIN PANEL
          </div>
          <nav className="mb-nav">
            <Link
              to="/admin/dashboard"
              className="mb-nav-item"
            >
              <span>📊</span>
              Dashboard
            </Link>
            <Link
              to="/admin/users"
              className="mb-nav-item"
            >
              <span>👥</span>
              Manage Users
            </Link>
            <Link
              to="/admin/properties"
              className="mb-nav-item"
            >
              <span>🏠</span>
              Manage Properties
            </Link>
            <Link
              to="/admin/bookings"
              className="mb-nav-item active"
            >
              <span>📅</span>
              Manage Bookings
            </Link>

          </nav>
          {/* ADD PROPERTY */}
          <button
            className="mb-add-property"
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
            className="mb-logout"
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
        {/* main*/}
        <main className="mb-main">
          {/* header*/}
          <header className="mb-header">
            <div>
              <span className="mb-label">
                SMART RENTAL
              </span>
              <h1>
                Manage Bookings
              </h1>
              <p>
                Manage all rental bookings
                from one place.
              </p>
            </div>
            {/* ADMIN */}

            <div className="mb-admin-profile">
              <div className="mb-admin-avatar">
                🛡️
              </div>
              <div>
                <strong>
                  Admin
                </strong>

                <span>
                  Administrator
                </span>
              </div>
            </div>
          </header>


          {/* search*/}
          <div className="mb-search">
            <span>
              🔍
            </span>
            <input
              type="text"
              placeholder="Search property, tenant, owner, email, phone..."
              value={search}
              onChange={(e) =>
                setSearch(
                  e.target.value
                )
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


          {/*booking cards */}
          <section className="mb-card">
            <div className="mb-card-header">
              <div>
                <span>
                  BOOKING MANAGEMENT
                </span>
                <h2>
                  All Bookings
                </h2>
              </div>
              <strong>
                {filteredBookings.length}{" "}
                Bookings
              </strong>
            </div>

            {/* table */}
            <div className="mb-table-wrapper">
              <table className="mb-table">
                <thead>
                  <tr>
                    <th>
                      Property
                    </th>
                    <th>
                      Tenant Information
                    </th>
                    <th>
                      Owner Information
                    </th>
                    <th>
                      Date
                    </th>
                    <th>
                      Status
                    </th>
                    <th>
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filteredBookings.map(
                    (booking) => (
                      <tr
                        key={
                          booking._id
                        }
                      >

    {/* property */}
      <td>
      <div className="property-info">
      <strong>
      {booking
      .property
      ?.title ||
     "Property"}
      </strong>
        <span>
        📍{" "}
          {booking
          .property
            ?.city ||
            booking
         .property
         ?.location ||
           "-"}
         </span>
        {booking
          .property
          ?.rent !==
          undefined && (
            <span>
             ₹
           {Number(
            booking
            .property
            .rent
           ).toLocaleString(
              "en-IN"
              )}
            /month
           </span>
           )}
           </div>
    </td>


                        {/* 
         TENANT INFORMATION
                       */}
      <td>
         <div className="person-info">
     <div className="person-avatar tenant-avatar">
           👤
       </div>
         <div>
       <strong>
      {booking
    .tenant
    ?.name ||
              "Unknown Tenant"}
          </strong>
        <span>
      📧{" "}
      {booking
      .tenant
  ?.email ||
  "Email not available"}
  </span>

  <span>
  📱{" "}
    {booking
      .tenant
  ?.phone ||
  "Phone not available"}
      </span>
      </div>
      </div>
      </td>


                        {/*
  OWNER INFORMATION
                         */}
                        <td>
  <div className="person-info">
  <div className="person-avatar owner-avatar">
             </div>
  <div>
  <strong>
  {booking
  .owner
   ?.name ||
   "Unknown Owner"}
  </strong>

  <span>
  📧{" "}
    {booking
    .owner
    ?.email ||
    "Email not available"}
    </span>
    <span>
    📱{" "}
    {booking
       .owner
      ?.phone ||
    "Phone not available"}
    </span>
  </div>
  </div>
  </td>


 {/* DATE */}

         <td>
  <div className="date-info">
<strong>
{booking.visitDate
? new Date(
 booking.visitDate
).toLocaleDateString(
"en-IN"
)
 : "-"}
</strong>
{booking.visitTime && (
<span>
🕐{" "}
{
booking.visitTime
}
</span>
 )}

 {booking.bookingType && (
 <span>
{booking
.bookingType
.replace(
  "_",
 " "
 )}
</span>
)}
</div>
</td>


 {/*
 STATUS
*/}
<td>
<span
className={`mb-status ${
 booking.status ||
"pending"
}`}
>
{booking.status ||
  "pending"}
</span>
</td>
{/* 
ACTIONS*/}
<td>
<div className="mb-actions">
<button
type="button"
className="mb-confirm"
onClick={() =>
updateStatus(
 booking._id,
  "confirmed"
 )
}
>
✓ Confirm
</button>

  <button
 type="button"
 className="mb-reject"
 onClick={() =>
  updateStatus(
   booking._id,
   "rejected"
  )
 }
  >
✕ Reject
 </button>

<button
  type="button"
 className="mb-cancel"
 onClick={() =>
updateStatus(
booking._id,
"cancelled"
 )
}
 >
Cancel
</button>
<button
type="button"
className="mb-delete"
onClick={() =>
deleteBooking(
booking._id
 )
}
>
🗑 </button>

</div>
</td>
</tr>
)
)}</tbody>
</table>
{filteredBookings.length ===
0 && (
<div className="mb-empty">
 No bookings found.
</div>
)}
</div>
</section>
</main>

</div>
   </>
  );
}



//css
const bookingCSS = `

* {
  box-sizing: border-box;
}

.mb-page {
  min-height: 100vh;
  width: 100%;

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

.mb-sidebar {
  width: 250px;
  min-height: 100vh;

  background: #111827;
  color: white;

  padding: 28px 18px;

  display: flex;
  flex-direction: column;

  position: sticky;
  top: 0;
}

.mb-logo {
  display: flex;
  align-items: center;

  gap: 10px;

  font-size: 23px;

  margin-bottom: 35px;
}

.mb-logo span {
  font-size: 28px;
}

.mb-panel-title {
  font-size: 11px;

  font-weight: 700;

  letter-spacing: 2px;

  color: #9ca3af;

  margin-bottom: 15px;
}

.mb-nav {
  display: flex;

  flex-direction: column;

  gap: 8px;
}

.mb-nav-item {
  text-decoration: none;

  color: #d1d5db;

  padding: 13px 14px;

  border-radius: 9px;

  display: flex;
  align-items: center;

  gap: 11px;

  font-size: 14px;

  font-weight: 600;
}

.mb-nav-item:hover {
  color: white;

  background: #1f2937;
}

.mb-nav-item.active {
  background: #374151;

  color: white;
}

.mb-add-property {
  margin-top: 30px;

  border: none;

  background: white;

  color: #111827;

  padding: 13px;

  border-radius: 9px;

  font-size: 14px;

  font-weight: 700;

  cursor: pointer;
}

.mb-logout {
  margin-top: auto;

  border: 1px solid #374151;

  background: transparent;

  color: white;

  padding: 13px;

  border-radius: 9px;

  font-weight: 700;

  cursor: pointer;
}


/* =====================================================
   MAIN
===================================================== */

.mb-main {
  flex: 1;

  min-width: 0;

  padding: 45px 42px;

  overflow: hidden;
}


/* =====================================================
   HEADER
===================================================== */

.mb-header {
  display: flex;

  justify-content: space-between;

  align-items: center;

  gap: 30px;

  margin-bottom: 30px;
}

.mb-label {
  color: #5146e5;

  font-size: 13px;

  font-weight: 800;

  letter-spacing: 4px;
}

.mb-header h1 {
  margin: 8px 0 5px;

  font-size: 48px;

  line-height: 1.1;
}

.mb-header p {
  margin: 0;

  color: #64748b;

  font-size: 18px;
}

.mb-admin-profile {
  min-width: 240px;

  background: white;

  border-radius: 18px;

  padding: 16px 20px;

  display: flex;

  align-items: center;

  gap: 14px;

  box-shadow:
    0 8px 25px
    rgba(15, 23, 42, 0.07);
}

.mb-admin-avatar {
  width: 52px;
  height: 52px;

  border-radius: 50%;

  background: #111827;

  display: flex;

  align-items: center;
  justify-content: center;

  font-size: 25px;
}

.mb-admin-profile strong,
.mb-admin-profile span {
  display: block;
}

.mb-admin-profile strong {
  font-size: 16px;
}

.mb-admin-profile span {
  color: #64748b;

  margin-top: 4px;

  font-size: 13px;
}


/* =====================================================
   SEARCH
===================================================== */

.mb-search {
  background: white;

  min-height: 72px;

  border-radius: 16px;

  display: flex;

  align-items: center;

  padding: 0 22px;

  gap: 14px;

  margin-bottom: 30px;

  box-shadow:
    0 8px 25px
    rgba(15, 23, 42, 0.05);
}

.mb-search > span {
  font-size: 25px;
}

.mb-search input {
  flex: 1;

  border: none;

  outline: none;

  font-size: 17px;

  color: #111827;

  background: transparent;
}

.mb-search input::placeholder {
  color: #64748b;
}

.mb-search button {
  border: none;

  background: #eef2f7;

  width: 35px;
  height: 35px;

  border-radius: 50%;

  cursor: pointer;
}


/* =====================================================
   CARD
===================================================== */

.mb-card {
  background: white;

  border-radius: 20px;

  padding: 30px;

  box-shadow:
    0 8px 25px
    rgba(15, 23, 42, 0.05);
}

.mb-card-header {
  display: flex;

  justify-content:
    space-between;

  align-items: flex-end;

  gap: 20px;

  margin-bottom: 25px;
}

.mb-card-header span {
  font-size: 13px;

  color: #111827;

  font-weight: 600;
}

.mb-card-header h2 {
  margin: 6px 0 0;

  font-size: 32px;
}

.mb-card-header > strong {
  font-size: 20px;
}


/* =====================================================
   TABLE
===================================================== */

.mb-table-wrapper {
  width: 100%;

  overflow-x: auto;

  overflow-y: visible;
}

.mb-table {
  width: 100%;

  min-width: 1450px;

  border-collapse:
    separate;

  border-spacing:
    0 12px;
}

.mb-table thead th {
  text-align: left;

  padding: 10px 16px;

  font-size: 17px;

  color: #1f2937;

  white-space: nowrap;
}

.mb-table tbody tr {
  background: #f8fafc;
}

.mb-table tbody td {
  padding: 18px 16px;

  min-height: 120px;

  vertical-align: middle;

  white-space: nowrap;
}

.mb-table tbody td:first-child {
  border-radius:
    14px 0 0 14px;
}

.mb-table tbody td:last-child {
  border-radius:
    0 14px 14px 0;
}

.mb-table tbody tr:hover {
  background: #f1f5f9;
}


/* =====================================================
   PROPERTY INFO
===================================================== */

.property-info {
  display: flex;

  flex-direction: column;

  gap: 6px;

  min-width: 190px;
}

.property-info strong {
  font-size: 16px;
}

.property-info span {
  color: #64748b;

  font-size: 12px;
}


/* =====================================================
   PERSON INFO
===================================================== */

.person-info {
  display: flex;

  align-items: center;

  gap: 12px;

  min-width: 250px;
}

.person-avatar {
  width: 45px;
  height: 45px;

  border-radius: 50%;

  display: flex;

  align-items: center;

  justify-content: center;

  font-size: 20px;

  flex-shrink: 0;
}

.tenant-avatar {
  background: #eef2ff;
}

.owner-avatar {
  background: #ecfdf5;
}

.person-info > div:last-child {
  display: flex;

  flex-direction: column;

  gap: 4px;

  min-width: 0;
}

.person-info strong {
  font-size: 15px;
}

.person-info span {
  color: #64748b;

  font-size: 12px;

  max-width: 240px;

  overflow: hidden;

  text-overflow: ellipsis;
}


/* =====================================================
   DATE
===================================================== */

.date-info {
  min-width: 125px;

  display: flex;

  flex-direction: column;

  gap: 5px;
}

.date-info strong {
  font-size: 14px;
}

.date-info span {
  color: #64748b;

  font-size: 12px;

  text-transform: capitalize;
}


/* =====================================================
   STATUS
===================================================== */

.mb-status {
  display: inline-flex;

  align-items: center;

  justify-content: center;

  min-width: 105px;

  height: 42px;

  padding: 0 17px;

  border-radius: 25px;

  font-size: 14px;

  font-weight: 700;

  text-transform: capitalize;
}

.mb-status.confirmed {
  background: #dcfce7;

  color: #15803d;
}

.mb-status.pending {
  background: #fff7ed;

  color: #c2410c;
}

.mb-status.rejected {
  background: #fee2e2;

  color: #dc2626;
}

.mb-status.cancelled {
  background: #e5e7eb;

  color: #374151;
}


/* =====================================================
   ACTIONS
===================================================== */

.mb-actions {
  display: flex;

  align-items: center;

  gap: 8px;

  flex-wrap: nowrap;

  width: max-content;
}

.mb-actions button {
  height: 44px;

  border: none;

  border-radius: 9px;

  padding: 0 14px;

  display: inline-flex;

  align-items: center;

  justify-content: center;

  white-space: nowrap;

  font-size: 14px;

  font-weight: 700;

  cursor: pointer;
}

.mb-confirm {
  background: #16a34a;

  color: white;

  min-width: 120px;
}

.mb-reject {
  background: #dc2626;

  color: white;

  min-width: 105px;
}

.mb-cancel {
  background: #f59e0b;

  color: white;

  min-width: 90px;
}

.mb-delete {
  background: #111827;

  color: white;

  min-width: 48px;
}


/* =====================================================
   EMPTY
===================================================== */

.mb-empty {
  text-align: center;

  padding: 60px 20px;

  color: #64748b;

  font-size: 17px;
}


/* =====================================================
   LOADING
===================================================== */

.mb-loading {
  min-height: 100vh;

  background: #f4f7fc;

  display: flex;

  flex-direction: column;

  align-items: center;

  justify-content: center;
}

.mb-loading h2 {
  margin: 15px 0 5px;
}

.mb-loading p {
  color: #64748b;
}

.mb-spinner {
  width: 45px;

  height: 45px;

  border: 4px solid #e5e7eb;

  border-top-color: #111827;

  border-radius: 50%;

  animation:
    mb-spin
    0.8s linear infinite;
}

@keyframes mb-spin {
  to {
    transform: rotate(360deg);
  }
}


/* =====================================================
   RESPONSIVE
===================================================== */

@media (max-width: 1000px) {

  .mb-sidebar {
    width: 220px;
  }

  .mb-main {
    padding: 30px 20px;
  }

  .mb-header {
    align-items: flex-start;

    flex-direction: column;
  }

  .mb-admin-profile {
    width: 100%;
  }

}

@media (max-width: 650px) {

  .mb-sidebar {
    display: none;
  }

  .mb-main {
    padding: 20px 12px;
  }

  .mb-header h1 {
    font-size: 34px;
  }

  .mb-card {
    padding: 18px;
  }

}

`;

export default ManageBookings;