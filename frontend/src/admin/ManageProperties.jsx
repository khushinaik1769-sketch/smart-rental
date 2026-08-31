import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  getAllAdminProperties,
  updateAdminPropertyStatus,
  deleteAdminProperty,
} from "../services/api";

function ManageProperties() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadProperties();
  }, []);

  const loadProperties = async () => {
    try {
      setLoading(true);
      setError("");

      const response =
        await getAllAdminProperties();

      if (response.data.success) {
        setProperties(
          response.data.properties || []
        );
      }
    } catch (error) {
      console.error(
        "Load Properties Error:",
        error
      );

      setError(
        error.response?.data?.message ||
          "Unable to load properties"
      );
    } finally {
      setLoading(false);
    }
  };

  // CHANGE PROPERTY STATUS
  const handleStatusChange = async (
    propertyId,
    status
  ) => {
    try {
      const response =
        await updateAdminPropertyStatus(
          propertyId,
          status
        );

      if (response.data.success) {
        setProperties((previous) =>
          previous.map((property) =>
            property._id === propertyId
              ? {
                  ...property,
                  status: status,
                }
              : property
          )
        );
      }
    } catch (error) {
      console.error(
        "Status Update Error:",
        error
      );

      alert(
        error.response?.data?.message ||
          "Failed to update property status"
      );
    }
  };

  // ==========================================
  // DELETE PROPERTY
  // ==========================================

  const handleDelete = async (
    propertyId,
    propertyTitle
  ) => {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete "${propertyTitle}"?`
    );

    if (!confirmDelete) {
      return;
    }

    try {
      const response =
        await deleteAdminProperty(
          propertyId
        );

      if (response.data.success) {
        setProperties((previous) =>
          previous.filter(
            (property) =>
              property._id !== propertyId
          )
        );

        alert(
          "Property deleted successfully"
        );
      }
    } catch (error) {
      console.error(
        "Delete Property Error:",
        error
      );

      alert(
        error.response?.data?.message ||
          "Failed to delete property"
      );
    }
  };

  // ==========================================
  // STATUS STYLE
  // ==========================================

  const getStatusStyle = (status) => {
    if (status === "available") {
      return {
        background: "#dcfce7",
        color: "#166534",
      };
    }

    if (status === "rented") {
      return {
        background: "#fee2e2",
        color: "#991b1b",
      };
    }

    return {
      background: "#fef3c7",
      color: "#92400e",
    };
  };

  // ==========================================
  // LOADING
  // ==========================================

  if (loading) {
    return (
      <div style={styles.center}>
        <div style={styles.loader}></div>
        <h3>Loading Properties...</h3>
      </div>
    );
  }

  return (
    <div style={styles.page}>

      {/* ======================================
          HEADER
      ====================================== */}

      <div style={styles.header}>

        <div>
          <Link
            to="/admin/dashboard"
            style={styles.back}
          >
            ← Admin Dashboard
          </Link>

          <h1 style={styles.title}>
            Manage Properties
          </h1>

          <p style={styles.subtitle}>
            Review and manage all rental
            properties.
          </p>
        </div>

        <div style={styles.count}>
          {properties.length} Properties
        </div>

      </div>

      {/* ======================================
          ERROR
      ====================================== */}

      {error && (
        <div style={styles.error}>
          <span>{error}</span>

          <button
            onClick={loadProperties}
            style={styles.retry}
          >
            Retry
          </button>
        </div>
      )}

      {/* ======================================
          NO PROPERTIES
      ====================================== */}

      {!error &&
        properties.length === 0 && (
          <div style={styles.empty}>
            <div style={styles.emptyIcon}>
              🏠
            </div>

            <h2>No Properties Found</h2>

            <p>
              There are no rental properties
              available.
            </p>
          </div>
        )}

      {/* ======================================
          PROPERTY GRID
      ====================================== */}

      <div style={styles.grid}>

        {properties.map((property) => (

          <div
            key={property._id}
            style={styles.card}
          >

            {/* IMAGE */}

            <div style={styles.imageBox}>

              {property.images &&
              property.images.length > 0 ? (
                <img
                  src={property.images[0]}
                  alt={property.title}
                  style={styles.image}
                  onError={(event) => {
                    event.currentTarget.style.display =
                      "none";

                    event.currentTarget.parentElement
                      .querySelector(
                        ".fallback"
                      )
                      .style.display = "flex";
                  }}
                />
              ) : null}

              <div
                className="fallback"
                style={{
                  ...styles.fallback,
                  display:
                    property.images &&
                    property.images.length > 0
                      ? "none"
                      : "flex",
                }}
              >
                🏠
              </div>

              <span
                style={{
                  ...styles.status,
                  ...getStatusStyle(
                    property.status
                  ),
                }}
              >
                {property.status
                  ?.charAt(0)
                  ?.toUpperCase() +
                  property.status?.slice(1)}
              </span>

            </div>

            {/* CONTENT */}

            <div style={styles.content}>

              <h2 style={styles.propertyTitle}>
                {property.title}
              </h2>

              <p style={styles.location}>
                📍 {property.location},{" "}
                {property.city}
              </p>

              <div style={styles.details}>

                <span>
                  🏠 {property.propertyType}
                </span>

                <span>
                  🛏️ {property.bedrooms || 0}
                </span>

                <span>
                  🚿 {property.bathrooms || 0}
                </span>

              </div>

              {/* RENT */}

              <div style={styles.priceBox}>

                <strong>
                  ₹
                  {Number(
                    property.rent || 0
                  ).toLocaleString("en-IN")}
                </strong>

                <span>
                  / month
                </span>

              </div>

              {/* OWNER */}

              <div style={styles.ownerBox}>

                <div style={styles.ownerAvatar}>
                  {property.owner?.name
                    ?.charAt(0)
                    ?.toUpperCase() || "O"}
                </div>

                <div>
                  <small>
                    Property Owner
                  </small>

                  <strong>
                    {property.owner?.name ||
                      "Unknown Owner"}
                  </strong>

                  <span>
                    {property.owner?.email ||
                      "No email"}
                  </span>
                </div>

              </div>

              {/* STATUS */}

              <div style={styles.statusBox}>

                <label>
                  Property Status
                </label>

                <select
                  value={
                    property.status ||
                    "available"
                  }
                  onChange={(event) =>
                    handleStatusChange(
                      property._id,
                      event.target.value
                    )
                  }
                  style={styles.select}
                >

                  <option value="available">
                    Available
                  </option>

                  <option value="pending">
                    Pending
                  </option>

                  <option value="rented">
                    Rented
                  </option>

                </select>

              </div>

              {/* ACTIONS */}

              <div style={styles.actions}>

                <Link
                  to={`/properties/${property._id}`}
                  style={styles.viewButton}
                >
                  View Property
                </Link>

                <button
                  onClick={() =>
                    handleDelete(
                      property._id,
                      property.title
                    )
                  }
                  style={styles.deleteButton}
                >
                  Delete
                </button>

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

// ==========================================
// STYLES
// ==========================================

const styles = {
  page: {
    minHeight: "100vh",
    padding: "40px",
    background:
      "linear-gradient(135deg,#f8fafc,#eef2ff)",
    fontFamily:
      "Arial, Helvetica, sans-serif",
    boxSizing: "border-box",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-end",
    gap: "20px",
    marginBottom: "30px",
  },

  back: {
    display: "inline-block",
    marginBottom: "15px",
    color: "#4f46e5",
    textDecoration: "none",
    fontWeight: "700",
  },

  title: {
    margin: 0,
    fontSize: "34px",
    color: "#111827",
  },

  subtitle: {
    color: "#6b7280",
    marginTop: "8px",
  },

  count: {
    background: "#111827",
    color: "#fff",
    padding: "12px 20px",
    borderRadius: "30px",
    fontWeight: "700",
    whiteSpace: "nowrap",
  },

  grid: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit,minmax(320px,1fr))",
    gap: "25px",
  },

  card: {
    background: "#fff",
    borderRadius: "20px",
    overflow: "hidden",
    boxShadow:
      "0 15px 40px rgba(0,0,0,0.08)",
  },

  imageBox: {
    height: "210px",
    background: "#eef2ff",
    position: "relative",
    overflow: "hidden",
  },

  image: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },

  fallback: {
    width: "100%",
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
    fontSize: "60px",
  },

  status: {
    position: "absolute",
    top: "15px",
    right: "15px",
    padding: "7px 12px",
    borderRadius: "20px",
    fontSize: "12px",
    fontWeight: "800",
  },

  content: {
    padding: "22px",
  },

  propertyTitle: {
    margin: 0,
    color: "#111827",
    fontSize: "21px",
  },

  location: {
    color: "#6b7280",
    margin: "8px 0 18px",
  },

  details: {
    display: "flex",
    flexWrap: "wrap",
    gap: "10px",
    color: "#4b5563",
    fontSize: "13px",
  },

  priceBox: {
    marginTop: "20px",
    paddingTop: "18px",
    borderTop:
      "1px solid #e5e7eb",
  },

  priceBoxStrong: {
    fontSize: "24px",
  },

  ownerBox: {
    marginTop: "18px",
    padding: "13px",
    background: "#f9fafb",
    borderRadius: "12px",
    display: "flex",
    gap: "12px",
    alignItems: "center",
  },

  ownerAvatar: {
    width: "42px",
    height: "42px",
    borderRadius: "50%",
    background: "#e0e7ff",
    color: "#4338ca",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "800",
    flexShrink: 0,
  },

  statusBox: {
    marginTop: "18px",
  },

  select: {
    width: "100%",
    padding: "10px",
    marginTop: "7px",
    border:
      "1px solid #d1d5db",
    borderRadius: "9px",
    background: "#fff",
    fontSize: "14px",
  },

  actions: {
    display: "flex",
    gap: "10px",
    marginTop: "18px",
  },

  viewButton: {
    flex: 1,
    textAlign: "center",
    textDecoration: "none",
    padding: "11px",
    borderRadius: "9px",
    background: "#111827",
    color: "#fff",
    fontWeight: "700",
    fontSize: "13px",
  },

  deleteButton: {
    border: "none",
    padding: "11px 16px",
    borderRadius: "9px",
    background: "#fee2e2",
    color: "#dc2626",
    fontWeight: "700",
    cursor: "pointer",
  },

  error: {
    background: "#fee2e2",
    color: "#991b1b",
    padding: "15px 20px",
    borderRadius: "12px",
    marginBottom: "20px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },

  retry: {
    border: "none",
    background: "#991b1b",
    color: "#fff",
    padding: "8px 15px",
    borderRadius: "7px",
    cursor: "pointer",
  },

  center: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    background: "#f5f7fb",
  },

  loader: {
    width: "40px",
    height: "40px",
    borderRadius: "50%",
    border:
      "4px solid #e5e7eb",
    borderTop:
      "4px solid #4f46e5",
  },

  empty: {
    background: "#fff",
    minHeight: "300px",
    borderRadius: "20px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    color: "#6b7280",
    marginBottom: "25px",
  },

  emptyIcon: {
    fontSize: "55px",
  },
};

export default ManageProperties;