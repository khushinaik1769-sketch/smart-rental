import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  getPropertyById,
  createBooking,
  createRentalRequest,
} from "../services/api";
function PropertyDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saved, setSaved] = useState(false);
  const [showRequest, setShowRequest] = useState(false);
  const [showBooking, setShowBooking] = useState(false);
  // Rental Request
  const [requestMessage, setRequestMessage] = useState("");
  const [moveInDate, setMoveInDate] = useState("");
  const [requestLoading, setRequestLoading] = useState(false);
  // Property Visit Booking
  const [booking, setBooking] = useState({
    date: "",
    time: "",
  });


  // FETCH PROPERTY

  useEffect(() => {
    fetchProperty();
  }, [id]);

  const fetchProperty = async () => {
    try {
      setLoading(true);

      const response = await getPropertyById(id);

      if (response.data.success) {
        setProperty(
          response.data.property ||
            response.data.data
        );
      }
    } catch (error) {
      console.error(
        "Fetch Property Error:",
        error
      );
    } finally {
      setLoading(false);
    }
  };

 
  // RENTAL REQUEST
  const handleRequest = async (e) => {
    e.preventDefault();

    if (!property?._id) {
      alert("Property information not available.");
      return;
    }

    if (!moveInDate) {
      alert("Please select move-in date.");
      return;
    }
    if (!requestMessage.trim()) {
      alert("Please enter a message.");
      return;
    }

    try {
      setRequestLoading(true);

      const response = await createRentalRequest(
        property._id,
        {
          moveInDate: moveInDate,
          message: requestMessage.trim(),
        }
      );

      if (response.data.success) {
        alert(
          "Rental request sent successfully!"
        );

        setShowRequest(false);

        setRequestMessage("");
        setMoveInDate("");
      }
    } catch (error) {
      console.error(
        "Create Rental Request Error:",
        error
      );

      alert(
        error.response?.data?.message ||
          "Unable to send rental request."
      );
    } finally {
      setRequestLoading(false);
    }
  };


  // BOOK PROPERTY VISIT

  const handleBooking = async (e) => {
    e.preventDefault();

    if (!booking.date || !booking.time) {
      alert("Please select date and time.");
      return;
    }

    if (!property?._id) {
      alert("Property information not available.");
      return;
    }

    try {
      const response = await createBooking(
        property._id,
        {
          visitDate: booking.date,
          visitTime: booking.time,
        }
      );

      if (response.data.success) {
        alert(
          "Property visit booked successfully!"
        );

        setShowBooking(false);

        setBooking({
          date: "",
          time: "",
        });

        navigate("/tenant/bookings");
      }
    } catch (error) {
      console.error(
        "Create Booking Error:",
        error
      );

      alert(
        error.response?.data?.message ||
          "Unable to book property visit."
      );
    }
  };

  // ==========================================
  // LOADING
  // ==========================================

  if (loading) {
    return (
      <div className="property-not-found">
        <h2>Loading Property...</h2>
      </div>
    );
  }

  // ==========================================
  // NOT FOUND
  // ==========================================

  if (!property) {
    return (
      <div className="property-not-found">
        <h1>Property Not Found</h1>

        <p>
          The property you are looking for does
          not exist.
        </p>

        <button
          onClick={() =>
            navigate("/properties")
          }
        >
          ← Back to Properties
        </button>
      </div>
    );
  }

  // PROPERTY IMAGE
  const propertyImage =
    property.images?.[0] ||
    "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80";

  // RETURN
  return (
    <div className="property-details-page">

      {/* BACK BUTTON */}

      <button
        className="property-back-btn"
        onClick={() =>
          navigate("/properties")
        }
      >
        ← Back to Properties
      </button>


      {/* IMAGE */}

      <div className="property-details-image">

        <img
          src={propertyImage}
          alt={property.title}
        />
        <span>
          {property.propertyType}
        </span>
        <button
          className={`property-details-save ${
            saved ? "saved" : ""
          }`}
          onClick={() =>
            setSaved(!saved)
          }
        >
          {saved
            ? "♥ Saved"
            : "♡ Save Property"}
        </button>

      </div>
      {/* MAIN CONTENT */}
      <div className="property-details-layout">
        {/* LEFT */}
        <div className="property-details-main">
          {/* HEADING */}
          <div className="property-details-heading">
            <div>
              <p>
                {property.propertyType}
              </p>

              <h1>
                {property.title}
              </h1>

              <span>
                📍 {property.location},{" "}
                {property.city}
              </span>

            </div>

            <div className="property-details-price">

              <strong>
                ₹
                {Number(
                  property.rent || 0
                ).toLocaleString()}
              </strong>

              <small>
                / month
              </small>

            </div>

          </div>


          {/* FEATURES */}

          <div className="property-details-features">

            <div>
              <span>🛏</span>

              <strong>
                {property.bedrooms}
              </strong>

              <small>
                Bedrooms
              </small>
            </div>


            <div>
              <span>🚿</span>

              <strong>
                {property.bathrooms}
              </strong>

              <small>
                Bathrooms
              </small>
            </div>


            <div>
              <span>📐</span>

              <strong>
                {property.area}
              </strong>

              <small>
                sq.ft.
              </small>
            </div>


            <div>
              <span>🚗</span>

              <strong>
                {property.status}
              </strong>

              <small>
                Status
              </small>
            </div>

          </div>


          {/* DESCRIPTION */}

          <div className="property-details-section">

            <h2>
              About this property
            </h2>

            <p>
              {property.description}
            </p>

          </div>


          {/* PROPERTY INFORMATION */}

          <div className="property-details-section">

            <h2>
              Property Information
            </h2>

            <div className="property-information-grid">

              <div>
                <span>
                  Property Type
                </span>

                <strong>
                  {property.propertyType}
                </strong>
              </div>


              <div>
                <span>
                  Furnishing
                </span>

                <strong>
                  {property.furnished}
                </strong>
              </div>


              <div>
                <span>
                  Bedrooms
                </span>

                <strong>
                  {property.bedrooms}
                </strong>
              </div>


              <div>
                <span>
                  Security Deposit
                </span>

                <strong>
                  ₹
                  {Number(
                    property.deposit || 0
                  ).toLocaleString()}
                </strong>
              </div>

            </div>

          </div>


          {/* AMENITIES */}

          <div className="property-details-section">

            <h2>
              Amenities
            </h2>

            <div className="property-amenities">

              {property.amenities?.length > 0 ? (

                property.amenities.map(
                  (amenity, index) => (

                    <span key={index}>
                      ✓ {amenity}
                    </span>

                  )
                )

              ) : (

                <span>
                  No amenities listed
                </span>

              )}

            </div>

          </div>

        </div>


        {/* RIGHT SIDEBAR */}

        <div className="property-details-sidebar">

          {/* OWNER */}

          <div className="property-owner-card">

            <h2>
              Property Owner
            </h2>

            <div className="property-owner">

              <div className="property-owner-avatar">

                {property.owner?.name
                  ?.charAt(0)
                  ?.toUpperCase() || "O"}

              </div>

              <div>

                <strong>
                  {property.owner?.name ||
                    "Property Owner"}
                </strong>

                <span>
                  Property Owner
                </span>

              </div>

            </div>


            {property.owner?.phone && (

              <div className="owner-contact">

                📞 {property.owner.phone}

              </div>

            )}

          </div>


          {/* ACTION CARD */}

          <div className="property-action-card">

            <h2>
              Interested in this property?
            </h2>

            <p>
              Send a rental request or
              schedule a property visit.
            </p>


            {/* RENTAL REQUEST */}

            <button
              className="send-request-btn"
              onClick={() =>
                setShowRequest(true)
              }
            >
              Send Rental Request
            </button>


            {/* PROPERTY VISIT */}

            <button
              className="book-visit-btn"
              onClick={() =>
                setShowBooking(true)
              }
            >
              📅 Book Property Visit
            </button>

          </div>

        </div>

      </div>


      {/* 
          RENTAL REQUEST MODAL
       */}

      {showRequest && (

        <div
          className="property-modal-overlay"
          onClick={() =>
            setShowRequest(false)
          }
        >

          <div
            className="property-modal"
            onClick={(e) =>
              e.stopPropagation()
            }
          >

            <button
              className="property-modal-close"
              onClick={() =>
                setShowRequest(false)
              }
            >
              ×
            </button>


            <h2>
              Send Rental Request
            </h2>

            <p>
              Send your interest to the
              property owner.
            </p>


            <form
              onSubmit={handleRequest}
            >

              {/* MOVE-IN DATE */}

              <label>
                Move-in Date
              </label>

              <input
                type="date"
                value={moveInDate}
                min={
                  new Date()
                    .toISOString()
                    .split("T")[0]
                }
                onChange={(e) =>
                  setMoveInDate(
                    e.target.value
                  )
                }
                required
              />


              {/* MESSAGE */}

              <label>
                Message
              </label>

              <textarea
                rows="5"
                placeholder="Write a message to the owner..."
                value={requestMessage}
                onChange={(e) =>
                  setRequestMessage(
                    e.target.value
                  )
                }
                required
              />


              {/* SEND */}

              <button
                type="submit"
                disabled={requestLoading}
              >
                {requestLoading
                  ? "Sending..."
                  : "Send Request"}
              </button>

            </form>

          </div>

        </div>

      )}


      {/*booking modal*/}

      {showBooking && (

        <div
          className="property-modal-overlay"
          onClick={() =>
            setShowBooking(false)
          }
        >

          <div
            className="property-modal"
            onClick={(e) =>
              e.stopPropagation()
            }
          >

            <button
              className="property-modal-close"
              onClick={() =>
                setShowBooking(false)
              }
            >
              ×
            </button>


            <h2>
              Book Property Visit
            </h2>

            <p>
              Select your preferred visit
              date and time.
            </p>


            <form
              onSubmit={handleBooking}
            >

              {/* DATE */}

              <label>
                Visit Date
              </label>

              <input
                type="date"
                value={booking.date}
                min={
                  new Date()
                    .toISOString()
                    .split("T")[0]
                }
                onChange={(e) =>
                  setBooking({
                    ...booking,
                    date: e.target.value,
                  })
                }
                required
              />


              {/* TIME */}

              <label>
                Visit Time
              </label>

              <select
                value={booking.time}
                onChange={(e) =>
                  setBooking({
                    ...booking,
                    time: e.target.value,
                  })
                }
                required
              >

                <option value="">
                  Select Time
                </option>

                <option value="10:00 AM">
                  10:00 AM
                </option>

                <option value="11:00 AM">
                  11:00 AM
                </option>

                <option value="12:00 PM">
                  12:00 PM
                </option>

                <option value="03:00 PM">
                  03:00 PM
                </option>

                <option value="04:00 PM">
                  04:00 PM
                </option>

                <option value="05:00 PM">
                  05:00 PM
                </option>

              </select>


              <button type="submit">
                Confirm Visit
              </button>

            </form>

          </div>

        </div>

      )}

    </div>
  );
}

export default PropertyDetails;