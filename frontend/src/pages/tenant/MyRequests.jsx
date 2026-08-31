import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  getTenantRequests,
} from "../../services/api";

function MyRequests() {
  const navigate = useNavigate();

  const [requests, setRequests] = useState([]);
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);

  // ==========================================
  // FETCH TENANT REQUESTS
  // ==========================================

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      setLoading(true);

      const response = await getTenantRequests();

      if (response.data.success) {
        const data =
          response.data.requests ||
          response.data.data ||
          [];

        setRequests(data);
      }
    } catch (error) {
      console.error(
        "Fetch Tenant Requests Error:",
        error
      );

      alert(
        error.response?.data?.message ||
          "Unable to load rental requests."
      );
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // STATUS NORMALIZATION
  // ==========================================

  const getStatus = (request) => {
    return (
      request.status ||
      "pending"
    ).toLowerCase();
  };

  // ==========================================
  // FILTER
  // ==========================================

  const filteredRequests =
    filter === "All"
      ? requests
      : requests.filter(
          (request) =>
            getStatus(request) ===
            filter.toLowerCase()
        );

  // ==========================================
  // COUNTS
  // ==========================================

  const pendingCount = requests.filter(
    (request) =>
      getStatus(request) === "pending"
  ).length;

  const approvedCount = requests.filter(
    (request) =>
      getStatus(request) === "approved"
  ).length;

  const rejectedCount = requests.filter(
    (request) =>
      getStatus(request) === "rejected"
  ).length;

  // ==========================================
  // LOADING
  // ==========================================

  if (loading) {
    return (
      <div className="my-requests-page">

        <div className="my-requests-empty">

          <h2>
            Loading Requests...
          </h2>

        </div>

      </div>
    );
  }

  // ==========================================
  // RETURN
  // ==========================================

  return (
    <div className="my-requests-page">

      {/* ==========================================
          HEADER
      ========================================== */}

      <div className="my-requests-header">

        <div>

          <p>
            MY REQUESTS
          </p>

          <h1>
            Property Requests
          </h1>

          <span>
            Track all your rental property requests.
          </span>

        </div>

        <button
          className="my-requests-search-btn"
          onClick={() =>
            navigate("/properties")
          }
        >
          🔍 Find Property
        </button>

      </div>


      {/* ==========================================
          SUMMARY
      ========================================== */}

      <div className="my-requests-summary">

        {/* TOTAL */}

        <div>

          <strong>
            {requests.length}
          </strong>

          <span>
            Total Requests
          </span>

        </div>


        {/* PENDING */}

        <div>

          <strong>
            {pendingCount}
          </strong>

          <span>
            Pending
          </span>

        </div>


        {/* APPROVED */}

        <div>

          <strong>
            {approvedCount}
          </strong>

          <span>
            Approved
          </span>

        </div>


        {/* REJECTED */}

        <div>

          <strong>
            {rejectedCount}
          </strong>

          <span>
            Rejected
          </span>

        </div>

      </div>


      {/* ==========================================
          FILTER
      ========================================== */}

      <div className="my-requests-filter">

        {[
          "All",
          "Pending",
          "Approved",
          "Rejected",
        ].map((item) => (

          <button
            key={item}
            className={
              filter === item
                ? "active"
                : ""
            }
            onClick={() =>
              setFilter(item)
            }
          >
            {item}
          </button>

        ))}

      </div>


      {/* ==========================================
          REQUEST LIST
      ========================================== */}

      <div className="my-requests-list">

        {filteredRequests.length > 0 ? (

          filteredRequests.map(
            (request) => {

              // STATUS

              const status =
                getStatus(request);

              // PROPERTY

              const property =
                request.property || {};

              const propertyId =
                property._id ||
                request.propertyId;

              return (

                <div
                  className="my-request-card"
                  key={
                    request._id ||
                    request.id
                  }
                >

                  {/* ==================================
                      LEFT - PROPERTY
                  ================================== */}

                  <div className="my-request-main">

                    <div className="my-request-icon">
                      🏠
                    </div>

                    <div>

                      <h2>
                        {
                          property.title ||
                          request.propertyTitle ||
                          "Property"
                        }
                      </h2>


                      <p>

                        📍{" "}

                        {
                          property.location ||
                          request.location ||
                          ""
                        }

                        {
                          property.city
                            ? `, ${property.city}`
                            : ""
                        }

                      </p>


                      <div className="my-request-details">

                        {/* RENT */}

                        <span>

                          💰 ₹

                          {Number(
                            property.rent ||
                            request.rent ||
                            0
                          ).toLocaleString()}

                          {" "}/ month

                        </span>


                        {/* MOVE-IN DATE */}

                        <span>

                          📅{" "}

                          {
                            request.moveInDate
                              ? new Date(
                                  request.moveInDate
                                ).toLocaleDateString(
                                  "en-IN"
                                )
                              : "Not specified"
                          }

                        </span>

                      </div>

                    </div>

                  </div>


                  {/* ==================================
                      RIGHT - STATUS
                  ================================== */}

                  <div className="my-request-right">

                    {/* STATUS */}

                    <span
                      className={`my-request-status ${status}`}
                    >

                      {
                        status
                          .charAt(0)
                          .toUpperCase() +
                        status.slice(1)
                      }

                    </span>


                    {/* VIEW PROPERTY */}

                    {propertyId && (

                      <button
                        className="my-request-view"
                        onClick={() =>
                          navigate(
                            `/properties/${propertyId}`
                          )
                        }
                      >
                        View Property
                      </button>

                    )}

                  </div>


                  {/* ==================================
                      MESSAGE
                  ================================== */}

                  <div className="my-request-message">

                    <strong>
                      Your Message:
                    </strong>

                    <span>
                      {
                        request.message ||
                        "No message"
                      }
                    </span>

                  </div>


                  {/* ==================================
                      APPROVED MESSAGE
                  ================================== */}

                  {status === "approved" && (

                    <div className="my-request-approved-message">

                      ✓ Your rental request has
                      been approved by the owner.

                    </div>

                  )}


                  {/* ==================================
                      REJECTED MESSAGE
                  ================================== */}

                  {status === "rejected" && (

                    <div className="my-request-rejected-message">

                      ✕ Your rental request has
                      been rejected by the owner.

                    </div>

                  )}


                  {/* ==================================
                      PENDING MESSAGE
                  ================================== */}

                  {status === "pending" && (

                    <div className="my-request-pending-message">

                      ⏳ Your rental request is waiting
                      for owner approval.

                    </div>

                  )}

                </div>

              );
            }
          )

        ) : (

          /* ==========================================
             EMPTY
          ========================================== */

          <div className="my-requests-empty">

            <div>
              📭
            </div>

            <h2>
              No Requests Found
            </h2>

            <p>
              You don't have any{" "}
              {filter.toLowerCase()}
              {" "}requests.
            </p>

            <button
              onClick={() =>
                navigate("/properties")
              }
            >
              🔍 Explore Properties
            </button>

          </div>

        )}

      </div>

    </div>
  );
}

export default MyRequests;