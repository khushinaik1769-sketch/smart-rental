import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  getTenantBookings,
  cancelBooking,
} from "../../services/api";

function MyBookings() {
  const navigate = useNavigate();

  const [bookings, setBookings] = useState([]);
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);

  // ==========================================
  // FETCH TENANT BOOKINGS
  // ==========================================

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      setLoading(true);

      const response = await getTenantBookings();

      if (response.data.success) {
        setBookings(response.data.bookings || []);
      } else {
        setBookings([]);
      }
    } catch (error) {
      console.error("Fetch Bookings Error:", error);

      alert(
        error.response?.data?.message ||
          "Unable to load bookings."
      );
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // CANCEL BOOKING
  // ==========================================

  const handleCancelBooking = async (bookingId) => {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this booking?"
    );

    if (!confirmed) return;

    try {
      const response = await cancelBooking(bookingId);

      if (response.data.success) {
        alert("Booking cancelled successfully!");

        fetchBookings();
      }
    } catch (error) {
      console.error("Cancel Booking Error:", error);

      alert(
        error.response?.data?.message ||
          "Unable to cancel booking."
      );
    }
  };

  // ==========================================
  // FILTER BOOKINGS
  // ==========================================

  const filteredBookings =
    filter === "All"
      ? bookings
      : filter === "Upcoming"
      ? bookings.filter((booking) =>
          ["pending", "confirmed"].includes(
            booking.status?.toLowerCase()
          )
        )
      : filter === "Completed"
      ? bookings.filter(
          (booking) =>
            booking.status?.toLowerCase() ===
            "completed"
        )
      : bookings.filter(
          (booking) =>
            booking.status?.toLowerCase() ===
            filter.toLowerCase()
        );

  // ==========================================
  // SUMMARY
  // ==========================================

  const upcomingCount = bookings.filter((booking) =>
    ["pending", "confirmed"].includes(
      booking.status?.toLowerCase()
    )
  ).length;

  const completedCount = bookings.filter(
    (booking) =>
      booking.status?.toLowerCase() ===
      "completed"
  ).length;

  // ==========================================
  // LOADING
  // ==========================================

  if (loading) {
    return (
      <div className="tenant-booking-empty">
        <h2>Loading Bookings...</h2>
        <p>Please wait.</p>
      </div>
    );
  }

  // ==========================================
  // UI
  // ==========================================

  return (
    <div className="tenant-bookings-page">

      {/* HEADER */}

      <div className="tenant-bookings-header">
        <div>
          <p>PROPERTY VISITS</p>

          <h1>My Bookings</h1>

          <span>
            Manage your upcoming and previous
            property visits.
          </span>
        </div>

        <button
          onClick={() =>
            navigate("/properties")
          }
        >
          + Book a Visit
        </button>
      </div>

      {/* SUMMARY */}

      <div className="tenant-booking-summary">

        <div className="booking-summary-card">
          <span>TOTAL BOOKINGS</span>

          <strong>
            {bookings.length}
          </strong>
        </div>

        <div className="booking-summary-card">
          <span>UPCOMING</span>

          <strong>
            {upcomingCount}
          </strong>
        </div>

        <div className="booking-summary-card">
          <span>COMPLETED</span>

          <strong>
            {completedCount}
          </strong>
        </div>

      </div>

      {/* FILTER */}

      <div className="tenant-booking-filter">

        <button
          className={
            filter === "All"
              ? "active"
              : ""
          }
          onClick={() =>
            setFilter("All")
          }
        >
          All
        </button>

        <button
          className={
            filter === "Upcoming"
              ? "active"
              : ""
          }
          onClick={() =>
            setFilter("Upcoming")
          }
        >
          Upcoming
        </button>

        <button
          className={
            filter === "Completed"
              ? "active"
              : ""
          }
          onClick={() =>
            setFilter("Completed")
          }
        >
          Completed
        </button>

      </div>

      {/* EMPTY */}

      {filteredBookings.length === 0 ? (

        <div className="tenant-booking-empty">

          <div className="booking-empty-icon">
            📅
          </div>

          <h2>
            No Bookings Found
          </h2>

          <p>
            You don't have any bookings in
            this category.
          </p>

          <button
            onClick={() =>
              navigate("/properties")
            }
          >
            Find a Property →
          </button>

        </div>

      ) : (

        <div className="tenant-booking-list">

          {filteredBookings.map(
            (booking) => {

              const property =
                booking.property || {};

              const owner =
                booking.owner || {};

              const status =
                booking.status?.toLowerCase() ||
                "pending";

              const propertyId =
                property._id ||
                booking.propertyId;

              return (
                <div
                  className="tenant-booking-card"
                  key={booking._id}
                >

                  {/* IMAGE */}

                  <div className="tenant-booking-image">

                    <img
                      src={
                        property.images?.[0] ||
                        "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=80"
                      }
                      alt={
                        property.title ||
                        "Property"
                      }
                    />

                  </div>

                  {/* DETAILS */}

                  <div className="tenant-booking-details">

                    <div className="tenant-booking-top">

                      <div>

                        <span className="booking-type">
                          Property Visit
                        </span>

                        <h2>
                          {property.title ||
                            "Property"}
                        </h2>

                        <p>
                          📍{" "}
                          {property.location ||
                            "Location not available"}
                          {property.city
                            ? `, ${property.city}`
                            : ""}
                        </p>

                      </div>

                      {/* STATUS */}

                      <span
                        className={`booking-status ${status}`}
                      >
                        {status
                          .charAt(0)
                          .toUpperCase() +
                          status.slice(1)}
                      </span>

                    </div>

                    {/* DATE / TIME / OWNER */}

                    <div className="booking-info">

                      <div className="booking-info-item">

                        <span>
                          DATE
                        </span>

                        <strong>
                          📅{" "}
                          {booking.visitDate
                            ? new Date(
                                booking.visitDate
                              ).toLocaleDateString()
                            : "N/A"}
                        </strong>

                      </div>

                      <div className="booking-info-item">

                        <span>
                          TIME
                        </span>

                        <strong>
                          🕐{" "}
                          {booking.visitTime ||
                            "N/A"}
                        </strong>

                      </div>

                      <div className="booking-info-item">

                        <span>
                          OWNER
                        </span>

                        <strong>
                          👤{" "}
                          {owner.name ||
                            "Owner"}
                        </strong>

                      </div>

                    </div>

                    {/* ACTIONS */}

                    <div className="tenant-booking-actions">

                      <button
                        className="booking-view-btn"
                        onClick={() => {
                          if (propertyId) {
                            navigate(
                              `/properties/${propertyId}`
                            );
                          }
                        }}
                      >
                        View Property
                      </button>

                      {/* CANCEL */}

                      {(status === "pending" ||
                        status === "confirmed") && (

                        <button
                          className="booking-cancel-btn"
                          onClick={() =>
                            handleCancelBooking(
                              booking._id
                            )
                          }
                        >
                          Cancel Booking
                        </button>

                      )}

                    </div>

                  </div>

                </div>
              );
            }
          )}

        </div>
      )}

    </div>
  );
}

export default MyBookings;