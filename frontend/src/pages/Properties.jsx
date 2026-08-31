import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import Navbar from "../components/Navbar";

import {
  getProperties,
  getSavedProperties,
  saveProperty,
  removeSavedProperty,
} from "../services/api";

function Properties() {
//states use 

  const [properties, setProperties] = useState([]);
  const [savedProperties, setSavedProperties] = useState([]);

  const [loading, setLoading] = useState(true);
  const [savedLoading, setSavedLoading] = useState(false);

  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("All Locations");
  const [propertyType, setPropertyType] = useState("All Types");
  const [budget, setBudget] = useState("Any Budget");
  const [bedrooms, setBedrooms] = useState("Any Bedrooms");

 //get all propty
  const fetchProperties = async () => {
    try {
      setLoading(true);

      const response = await getProperties();

      console.log("Properties API Response:", response.data);

      if (response.data?.success) {
        setProperties(response.data.properties || []);
      } else {
        setProperties([]);
      }
    } catch (error) {
      console.error(
        "Get Properties Error:",
        error.response?.data || error.message
      );

      setProperties([]);
    } finally {
      setLoading(false);
    }
  };

 //get saved property
  const fetchSavedProperties = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      setSavedProperties([]);
      return;
    }

    try {
      const response = await getSavedProperties();

      console.log(
        "Saved Properties API Response:",
        response.data
      );

      if (response.data?.success) {
        const saved = response.data.savedProperties || [];

        const ids = saved
          .map((item) => {
            if (item.property?._id) {
              return item.property._id;
           }

        if (item.property) {
             return item.property;
            }

            return null;
        })
          .filter(Boolean);

      setSavedProperties(ids);
      } else {
        setSavedProperties([]);
    }
    } catch (error) {
      console.error(
      "Saved Properties Error:",
        error.response?.data || error.message
      );
     setSavedProperties([]);
    }
  };

//load data 

  useEffect(() => {
    fetchProperties();
    fetchSavedProperties();
  }, []);

//check saved 

  const isSaved = (propertyId) => {
    return savedProperties.includes(propertyId);
  };

//save and remove proprty

  const handleFavorite = async (propertyId) => {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login first to save properties.");
      return;
    }

    try {
      setSavedLoading(true);

      if (isSaved(propertyId)) {
        await removeSavedProperty(propertyId);

        setSavedProperties((prev) =>
          prev.filter((id) => id !== propertyId)
        );
      } else {
        await saveProperty(propertyId);

        setSavedProperties((prev) => [
          ...prev,
          propertyId,
        ]);
      }
    } catch (error) {
      console.error(
        "Favorite Error:",
        error.response?.data || error.message
      );

      const message =
        error.response?.data?.message ||
        "Unable to update saved property.";

      alert(message);

      // Refresh saved properties if necessary
      fetchSavedProperties();
    } finally {
      setSavedLoading(false);
    }
  };

 //locations 

  const locations = [
    "All Locations",
    ...new Set(
      properties
        .map((property) => property.city)
        .filter(Boolean)
    ),
  ];

  // FILTER PROPERTIES
  

  const filteredProperties = properties.filter(
    (property) => {
      const title =
        property.title?.toLowerCase() || "";

      const propertyLocation =
        property.location?.toLowerCase() || "";

      const propertyCity =
        property.city?.toLowerCase() || "";

      const searchText =
        search.toLowerCase().trim();

      // SEARCH
      const matchesSearch =
        !searchText ||
        title.includes(searchText) ||
        propertyLocation.includes(searchText) ||
        propertyCity.includes(searchText);

      // LOCATION
      const matchesLocation =
        location === "All Locations" ||
        property.city === location;

      // PROPERTY TYPE
      const matchesType =
        propertyType === "All Types" ||
        property.propertyType === propertyType;

      // BUDGET
      let matchesBudget = true;

      if (budget === "Under ₹10,000") {
        matchesBudget = property.rent < 10000;
      }

      if (budget === "₹10,000 - ₹20,000") {
        matchesBudget =
          property.rent >= 10000 &&
          property.rent <= 20000;
      }

      if (budget === "₹20,000 - ₹30,000") {
        matchesBudget =
          property.rent > 20000 &&
          property.rent <= 30000;
      }

      if (budget === "Above ₹30,000") {
        matchesBudget = property.rent > 30000;
      }

      // BEDROOMS
      let matchesBedrooms = true;

      if (bedrooms !== "Any Bedrooms") {
        const bedroomNumber = Number(
          bedrooms.split(" ")[0]
        );

        matchesBedrooms =
          property.bedrooms === bedroomNumber;
      }

      return (
        matchesSearch &&
        matchesLocation &&
        matchesType &&
        matchesBudget &&
        matchesBedrooms
      );
    }
  );


  // LOADING
 

  if (loading) {
    return (
      <>
        <Navbar />

        <div className="properties-page">

          <div className="properties-loading">
            <div className="loading-spinner"></div>

            <h2>Loading Properties...</h2>

            <p>
              Please wait while we find available
              rental properties.
            </p>
          </div>

        </div>
      </>
    );
  }

  // PAGE
  return (
    <>
      {/* navbar */}

      <Navbar />


      {/* proprrty page  */}

      <div className="properties-page">

        {/* header*/}

        <div className="properties-header">

          <p>FIND YOUR HOME</p>

          <h1>
            Explore Properties
          </h1>

          <span>
            Find the perfect rental property
            for your needs.
          </span>

        </div>


        {/* search*/}

        <div className="properties-search-section">
          <div className="properties-search">
            <span>
              🔍
            </span>
            <input
              type="text"
              placeholder="Search by property name or location..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
            />

          </div>

        </div>


        {/* =filter*/}

        <div className="properties-filters">

          {/* LOCATION */}

          <div className="filter-group">

            <label>
              Location
            </label>

            <select
              value={location}
              onChange={(e) =>
                setLocation(e.target.value)
              }
            >
              {locations.map((item) => (
                <option
                  key={item}
                  value={item}
                >
                  {item}
                </option>
              ))}
            </select>

          </div>


          {/* PROPERTY TYPE */}

          <div className="filter-group">

            <label>
              Property Type
            </label>

            <select
              value={propertyType}
              onChange={(e) =>
                setPropertyType(e.target.value)
              }
            >

              <option value="All Types">
                All Types
              </option>

              <option value="Apartment">
                Apartment
              </option>

              <option value="House">
                House
              </option>

              <option value="Room">
                Room
              </option>

              <option value="Villa">
                Villa
              </option>

              <option value="PG">
                PG
              </option>

            </select>

          </div>


          {/* BUDGET */}

          <div className="filter-group">

            <label>
              Monthly Budget
            </label>

            <select
              value={budget}
              onChange={(e) =>
                setBudget(e.target.value)
              }
            >

              <option value="Any Budget">
                Any Budget
              </option>

              <option value="Under ₹10,000">
                Under ₹10,000
              </option>

              <option value="₹10,000 - ₹20,000">
                ₹10,000 - ₹20,000
              </option>

              <option value="₹20,000 - ₹30,000">
                ₹20,000 - ₹30,000
              </option>

              <option value="Above ₹30,000">
                Above ₹30,000
              </option>

            </select>

          </div>


          {/* BEDROOMS */}

          <div className="filter-group">

            <label>
              Bedrooms
            </label>

            <select
              value={bedrooms}
              onChange={(e) =>
                setBedrooms(e.target.value)
              }
            >

              <option value="Any Bedrooms">
                Any Bedrooms
              </option>

              <option value="1 Bedroom">
                1 Bedroom
              </option>

              <option value="2 Bedrooms">
                2 Bedrooms
              </option>

              <option value="3 Bedrooms">
                3 Bedrooms
              </option>

              <option value="4 Bedrooms">
                4 Bedrooms
              </option>

            </select>

          </div>

        </div>


        {/* ======================================
            PROPERTY COUNT
        ====================================== */}

        <div className="properties-count">

          <strong>
            {filteredProperties.length}
          </strong>

          <span>
            {" "}
            properties found
          </span>

        </div>


        {/* ======================================
            PROPERTY LIST
        ====================================== */}

        {filteredProperties.length > 0 ? (

          <div className="properties-grid">

            {filteredProperties.map(
              (property) => {

                const propertyId =
                  property._id;

                const image =
                  property.images &&
                  property.images.length > 0
                    ? property.images[0]
                    : "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=80";

                return (
                  <div
                    className="property-card"
                    key={propertyId}
                  >

                    {/* IMAGE */}

                    <div className="property-image-container">

                      <img
                        src={image}
                        alt={property.title}
                        className="property-image"
                      />


                      {/* TYPE */}

                      <span className="property-type">

                        {property.propertyType}

                      </span>


                      {/* FAVORITE */}

                      <button
                        type="button"
                        className="favorite-btn"
                        disabled={savedLoading}
                        onClick={() =>
                          handleFavorite(
                            propertyId
                          )
                        }
                      >

                        {isSaved(propertyId)
                          ? "❤️"
                          : "♡"}

                      </button>

                    </div>


                    {/* CONTENT */}

                    <div className="property-content">

                      <div className="property-top">

                        <h3>
                          {property.title}
                        </h3>

                      </div>


                      {/* LOCATION */}

                      <p className="property-location">

                        📍{" "}
                        {property.location}

                        {property.city
                          ? `, ${property.city}`
                          : ""}

                      </p>


                      {/* INFO */}

                      <div className="property-info">

                        <span>
                          🛏{" "}
                          {property.bedrooms || 0}
                          {" "}
                          Beds
                        </span>

                        <span>
                          🚿{" "}
                          {property.bathrooms || 0}
                          {" "}
                          Baths
                        </span>

                   <span>
                    📐{" "}
                   {property.area || 0}
                   {" "}
                    sq.ft.
                        </span>

                      </div>


                      {/* PRICE */}

                <div className="property-price">

                        <strong>
                          ₹
                    {Number(
                     property.rent || 0
                  ).toLocaleString()}
                        </strong>

                <span>
                 /month
                  </span>

                      </div>

                      {/* FURNISHING */}
    <div className="property-furnishing">
            {property.furnished ||
             "Unfurnished"}

                      </div>


                      {/* VIEW DETAILS */}

                      <Link
           to={`/properties/${propertyId}`}
                className="details-btn"
                      >
          View Details →
            </Link>

                </div>

               </div>
          );
         }
       )}

          </div>

        ) : (

          /* ====================================
             EMPTY STATE
          ==================================== */

          <div className="properties-empty">

            <div>
              🏠
            </div>

            <h2>
              No Properties Found
            </h2>

            <p>
              Try changing your search or
              filter options.
            </p>

            <button
              type="button"
              onClick={() => {
                setSearch("");
                setLocation("All Locations");
                setPropertyType("All Types");
                setBudget("Any Budget");
                setBedrooms("Any Bedrooms");
              }}
            >
              Clear Filters
            </button>

          </div>

        )}

      </div>
    </>
  );
}

export default Properties;