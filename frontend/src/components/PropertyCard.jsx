import { useState } from "react";
import { Link } from "react-router-dom";
import {
  saveProperty,
  removeSavedProperty,
} from "../services/api";
function PropertyCard({ property }) {
  const [saved, setSaved] = useState(
    property.isSaved || false
  );
  const [loading, setLoading] = useState(false);

  //saved and remove properyt
  const handleFavorite = async () => {
    if (loading) return;
    try {
      setLoading(true);
      if (saved) {
        await removeSavedProperty(
          property._id
        );
        setSaved(false);
        return;
      }
      await saveProperty(
        property._id
      );
      setSaved(true);
    } catch (error) {
      console.error(
        "Favorite Error:",
        error
      );
      // If already saved
      if (
        error.response?.status === 400
      ) {
        setSaved(true);
      } else {
        alert(
          error.response?.data?.message ||
          "Unable to save property"
        );
      }
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="property-card">

      {/* IMAGE*/}
      <div className="property-image-container">
        <img
          src={
            property.images?.[0] ||
            property.image
          }
          alt={property.title}
          className="property-image"
        />
        {/*FAVORITE*/}
        <button
          className="favorite-btn"
          onClick={handleFavorite}
          disabled={loading}
          title={
            saved
              ? "Remove from saved"
              : "Save property"
          }
        >
          {saved ? "❤️" : "♡"}
        </button>


        {/*PROPERTY TYPE */}
        <span className="property-type">
          {property.propertyType ||
            property.type}
        </span>
      </div>


      {/*CONTENt*/}

      <div className="property-content">
        <div className="property-top">
          <h3>
          {property.title}
        </h3>
          {property.rating && (
            <span className="rating">
              ⭐ {property.rating}
            </span>
          )}
        </div>
        {/* LOCATION */}
        <p className="property-location">
       📍 {property.location}
      {property.city
      ? `, ${property.city}`
       : ""}
        </p>
        {/* INFO */}
        <div className="property-info">
          <span>
            {property.bedrooms || 0} BHK
          </span>
          <span>
            ₹
            {Number(
              property.rent ||
              property.price ||
              0
            ).toLocaleString()}
            /month
          </span>
        </div>


        {/* VIEW DETAILS */}
        <Link
          to={`/properties/${property._id}`}
          className="details-btn"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}
export default PropertyCard;