import { useEffect, useState } from "react";

import {
  getOwnerRequests,
  acceptRentalRequest,
  rejectRentalRequest,
} from "../../services/api";

function BookingRequests() {
  const [requests, setRequests] = useState([]);
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(null);

  // FETCH OWNER REQUESTS

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      setLoading(true);

      const response =
        await getOwnerRequests();

      if (response.data.success) {
        const data =
          response.data.requests ||
          response.data.data ||
          [];

        setRequests(data);
      }
    } catch (error) {
      console.error(
        "Fetch Owner Requests Error:",
        error
      );

      alert(
        error.response?.data?.message ||
          "Unable to load booking requests."
      );
    } finally {
      setLoading(false);
    }
  };

  // APPROVE REQUEST

  const handleApprove = async (id) => {
    try {
      setActionLoading(id);

      const response =
        await acceptRentalRequest(id);

      if (response.data.success) {
        alert(
          "Rental request approved successfully!"
        );

        await fetchRequests();
      }
    } catch (error) {
      console.error(
        "Approve Request Error:",
        error
      );

      alert(
        error.response?.data?.message ||
          "Unable to approve request."
      );
    } finally {
      setActionLoading(null);
    }
  };


  // REJECT REQUEST
  
  const handleReject = async (id) => {
    const confirmReject = window.confirm(
      "Are you sure you want to reject this request?"
    );

    if (!confirmReject) return;

    try {
      setActionLoading(id);

      const response =
        await rejectRentalRequest(id);

      if (response.data.success) {
        alert(
          "Rental request rejected."
        );

        await fetchRequests();
      }
    } catch (error) {
      console.error(
        "Reject Request Error:",
        error
      );

      alert(
        error.response?.data?.message ||
          "Unable to reject request."
      );
    } finally {
      setActionLoading(null);
    }
  };

  // STATUS


  const getStatus = (request) => {
    return (
      request.status ||
      "pending"
    ).toLowerCase();
  };


  // FILTER
  
  const filteredRequests =
    filter === "All"
      ? requests
      : requests.filter(
          (request) =>
            getStatus(request) ===
            filter.toLowerCase()
        );


  // COUNTS
  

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

  // LOADING

  if (loading) {
    return (
      <div className="owner-requests-page">

    <div className="owner-request-empty">

      <h2>
       Loading Booking Requests...
    </h2>

    </div>

      </div>
    );
  }

  // RETURN
  
  return (
    <div className="owner-requests-page">

      {/* HEADER */}

      <div className="owner-requests-header">
        <div>
          <p>
            REQUEST MANAGEMENT
          </p>
          <h1>
            Booking Requests
          </h1>
          <span>
            Manage rental requests received from tenants.
          </span>
        </div>
      </div>
      {/* STATS */}

      <div className="owner-request-stats">
        <div className="owner-request-stat">
          <div className="owner-request-stat-icon">
            📋
          </div>
          <div>

            <span>
              Total Requests
            </span>

            <strong>
              {requests.length}
            </strong>

          </div>

        </div>


        <div className="owner-request-stat">

          <div className="owner-request-stat-icon">
            ⏳
          </div>

          <div>

            <span>
              Pending
            </span>

            <strong>
              {pendingCount}
            </strong>

          </div>

        </div>


        <div className="owner-request-stat">

          <div className="owner-request-stat-icon">
            ✓
          </div>

          <div>

            <span>
              Approved
            </span>

            <strong>
              {approvedCount}
            </strong>

          </div>

        </div>


        <div className="owner-request-stat">

          <div className="owner-request-stat-icon">
            ✕
          </div>

          <div>

            <span>
              Rejected
            </span>

            <strong>
              {rejectedCount}
            </strong>

          </div>

        </div>

      </div>


      {/* FILTER */}

      <div className="owner-request-filter">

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
                ? "request-filter active"
                : "request-filter"
            }
            onClick={() =>
              setFilter(item)
            }
          >
            {item}
          </button>

        ))}

      </div>


      {/* REQUEST LIST */}

      <div className="owner-request-list">

        {filteredRequests.length === 0 ? (

          <div className="owner-request-empty">

            <div>
              📭
            </div>

            <h2>
              No {filter.toLowerCase()} requests
            </h2>

            <p>
              There are currently no requests in this category.
            </p>

          </div>

        ) : (

          filteredRequests.map(
            (request) => {

              const status =
                getStatus(request);

              const tenant =
                request.tenant || {};

              const property =
                request.property || {};

              const requestId =
                request._id ||
                request.id;

              return (

                <div
                  className="owner-request-card"
                  key={requestId}
                >

                  {/* TENANT */}

                  <div className="owner-request-tenant">

                    <div className="owner-tenant-avatar">

                      {(
                        tenant.name ||
                        request.tenantName ||
                        "T"
                      )
                        .charAt(0)
                        .toUpperCase()}

                    </div>

                    <div>

                      <h3>
                        {
                          tenant.name ||
                          request.tenantName ||
                          "Tenant"
                        }
                      </h3>

                      <p>
                        {
                          tenant.email ||
                          request.email ||
                          ""
                        }
                      </p>

                      <span>
                        📞{" "}
                        {
                          tenant.phone ||
                          request.phone ||
                          "Not available"
                        }
                      </span>

                    </div>

                  </div>


                  {/* PROPERTY */}

                  <div className="owner-request-property">

                    <span className="request-property-label">
                      PROPERTY
                    </span>

                    <h3>
                      {
                        property.title ||
                        request.propertyTitle ||
                        "Property"
                      }
                    </h3>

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

                    <strong>
                      ₹
                      {Number(
                        property.rent ||
                        request.rent ||
                        0
                      ).toLocaleString()}

                      <small>
                        /month
                      </small>
                    </strong>

                  </div>


                  {/* MOVE-IN DATE */}

                  <div className="owner-request-date">

                    <span>
                      MOVE-IN DATE
                    </span>

                    <strong>

                      {request.moveInDate
                        ? new Date(
                            request.moveInDate
                          ).toLocaleDateString(
                            "en-IN"
                          )
                        : "Not specified"}

                    </strong>

                  </div>


                  {/* STATUS */}

                  <div className="owner-request-status">

                    <span
                      className={`request-status ${status}`}
                    >
                      {
                        status
                          .charAt(0)
                          .toUpperCase() +
                        status.slice(1)
                      }
                    </span>

                  </div>


                  {/* MESSAGE */}

                  <div className="owner-request-message">

                    <span>
                      TENANT MESSAGE
                    </span>

                    <p>
                      "
                      {
                        request.message ||
                        "No message"
                      }
                      "
                    </p>

                  </div>


                  {/* ACTIONS */}

                  {status === "pending" && (

                    <div className="owner-request-actions">

                      <button
                        className="request-approve"
                        disabled={
                          actionLoading ===
                          requestId
                        }
                        onClick={() =>
                          handleApprove(
                            requestId
                          )
                        }
                      >

                        {actionLoading ===
                        requestId
                          ? "Processing..."
                          : "✓ Approve"}

                      </button>


                      <button
                        className="request-reject"
                        disabled={
                          actionLoading ===
                          requestId
                        }
                        onClick={() =>
                          handleReject(
                            requestId
                          )
                        }
                      >

                        ✕ Reject

                      </button>

                    </div>

                  )}


                  {/* COMPLETED */}

                  {status === "approved" && (

                    <div className="owner-request-completed">

                      ✓ Request approved

                    </div>

                  )}


                  {status === "rejected" && (

                    <div className="owner-request-completed">

                      ✕ Request rejected

                    </div>

                  )}

                </div>

              );
            }
          )

        )}

      </div>

    </div>
  );
}

export default BookingRequests;