import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  getSavedProperties,
  removeSavedProperty,
} from "../../services/api";

function SavedProperties() {
  const navigate = useNavigate();

  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  // ==========================================
  // GET SAVED PROPERTIES
  // ==========================================

  useEffect(() => {
    fetchSavedProperties();
  }, []);

  const fetchSavedProperties = async () => {
    try {
      setLoading(true);

      const response =
        await getSavedProperties();

      console.log(
        "Saved Properties:",
        response.data
      );

      if (response.data.success) {
        setProperties(
          response.data.savedProperties || []
        );
      } else {
        setProperties([]);
      }

    } catch (error) {
      console.error(
        "Get Saved Properties Error:",
        error
      );

      setProperties([]);

    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // REMOVE SAVED PROPERTY
  // ==========================================

  const removeProperty = async (propertyId) => {
    try {
      await removeSavedProperty(
        propertyId
      );

      setProperties(
        (previousProperties) =>
          previousProperties.filter(
            (item) =>
              item.property?._id !==
              propertyId
          )
      );

    } catch (error) {
      console.error(
        "Remove Saved Property Error:",
        error
      );

      alert(
        error.response?.data?.message ||
          "Unable to remove property"
      );
    }
  };

  // ==========================================
  // LOADING
  // ==========================================

  if (loading) {
    return (
      <div className="saved-properties-page">

        <div className="saved-empty-state">

          <div className="saved-empty-icon">
            ⏳
          </div>

          <h2>
            Loading Saved Properties...
          </h2>

          <p>
            Please wait.
          </p>

        </div>

      </div>
    );
  }

  // ==========================================
  // PAGE
  // ==========================================

  return (
    <div className="saved-properties-page">

      {/* HEADER */}

      <div className="saved-properties-header">

        <div>

          <p>
            SAVED PROPERTIES
          </p>

          <h1>
            Your Saved Homes
          </h1>

          <span>
            Properties you have saved for later.
          </span>

        </div>

        <button
          className="saved-search-btn"
          onClick={() =>
            navigate("/properties")
          }
        >
          🔍 Find More
        </button>

      </div>


      {/* COUNT */}

      <div className="saved-properties-count">

        <strong>
          {properties.length}
        </strong>

        <span>
          Saved Properties
        </span>

      </div>


      {/* PROPERTY GRID */}

      {properties.length > 0 ? (

        <div className="saved-properties-grid">

          {properties.map((savedItem) => {

            // ==================================
            // IMPORTANT:
            // ACTUAL MONGODB PROPERTY
            // ==================================

            const property =
              savedItem.property;

            if (!property) {
              return null;
            }

            const propertyId =
              property._id;

            return (

              <div
                className="saved-property-card"
                key={savedItem._id}
              >

                {/* IMAGE */}

                <div className="saved-property-image">

                  <img
                    src={
                      property.images?.[0] ||
                      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=80"
                    }
                    alt={
                      property.title
                    }
                  />

                  <button
                    className="saved-heart-btn"
                    onClick={() =>
                      removeProperty(
                        propertyId
                      )
                    }
                    title="Remove from saved"
                  >
                    ❤️
                  </button>

                  <span className="saved-property-type">
                    {property.propertyType}
                  </span>

                </div>


                {/* CONTENT */}

                <div className="saved-property-content">

                  <h2>
                    {property.title}
                  </h2>


                  <p className="saved-property-location">

                    📍{" "}
                    {property.location}

                    {property.city
                      ? `, ${property.city}`
                      : ""}

                  </p>


                  {/* PRICE */}

                  <div className="saved-property-price">

                    <strong>
                      ₹
                      {Number(
                        property.rent || 0
                      ).toLocaleString()}
                    </strong>

                    <span>
                      / month
                    </span>

                  </div>


                  {/* DETAILS */}

                  <div className="saved-property-details">

                    <span>
                      🛏{" "}
                      {property.bedrooms || 0}
                      {" "}BHK
                    </span>

                    <span>
                      🚿{" "}
                      {property.bathrooms || 0}
                      {" "}Bath
                    </span>

                    <span>
                      📐{" "}
                      {property.area || 0}
                      {" "}sq.ft.
                    </span>

                  </div>


                  {/* FOOTER */}

                  <div className="saved-property-footer">

                    <span>
                      {property.furnished ||
                        "Unfurnished"}
                    </span>

                    <button
                      onClick={() => {

                        if (!propertyId) {
                          alert(
                            "Property ID not available."
                          );
                          return;
                        }

                        navigate(
                          `/properties/${propertyId}`
                        );

                      }}
                    >
                      View Details →
                    </button>

                  </div>

                </div>

              </div>

            );
          })}

        </div>

      ) : (

        /* EMPTY STATE */

        <div className="saved-empty-state">

          <div className="saved-empty-icon">
            💔
          </div>

          <h2>
            No Saved Properties
          </h2>

          <p>
            You haven't saved any properties yet.
            Start exploring and save your
            favourite homes.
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
  );
}

export default SavedProperties;