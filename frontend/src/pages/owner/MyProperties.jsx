import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../services/api";

function MyProperties() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);


  // GET OWNER PROPERTIES


  const fetchMyProperties = async () => {
    try {
      setLoading(true);

      const response = await API.get("/properties/owner");

      console.log("My Properties:", response.data);

      setProperties(response.data.properties || []);
    } catch (error) {
      console.error(
        "Get My Properties Error:",
        error.response?.data || error.message
      );

      alert(
        error.response?.data?.message ||
          "Failed to load your properties."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyProperties();
  }, []);


  // DELETE PROPERTY


  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this property?"
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/properties/${id}`);

      alert("Property deleted successfully.");

      setProperties((prev) =>
        prev.filter((property) => property._id !== id)
      );
    } catch (error) {
      console.error(
        "Delete Property Error:",
        error.response?.data || error.message
      );

      alert(
        error.response?.data?.message ||
          "Failed to delete property."
      );
    }
  };

  // SEARCH
  const searchText = search.trim().toLowerCase();

  const filteredProperties = properties.filter((property) => {
    const title = property.title?.toLowerCase() || "";
    const location = property.location?.toLowerCase() || "";
    const city = property.city?.toLowerCase() || "";
    const type = property.propertyType?.toLowerCase() || "";
    const furnished = property.furnished?.toLowerCase() || "";

    return (
      title.includes(searchText) ||
      location.includes(searchText) ||
      city.includes(searchText) ||
      type.includes(searchText) ||
      furnished.includes(searchText)
    );
  });


  // LOADING
  if (loading) {
    return (
      <div className="my-properties-page">

        <div className="my-properties-header">
          <div>
            <p>OWNER PANEL</p>

            <h1>My Properties</h1>

            <span>
              Manage all your rental properties from here.
            </span>
          </div>
        </div>

        <div className="my-properties-empty">

          <div>⏳</div>

          <h2>Loading Properties...</h2>

          <p>
            Please wait while your properties are loading.
          </p>

        </div>

      </div>
    );
  }

  return (
    <div className="my-properties-page">

      {/* HEADER*/}

      <div className="my-properties-header">

        <div>
          <p>OWNER PANEL</p>

          <h1>My Properties</h1>

          <span>
            Manage all your rental properties from here.
          </span>
        </div>

        <button
          className="my-properties-add-btn"
          onClick={() =>
            navigate("/owner/add-property")
          }
        >
          + Add Property
        </button>

      </div>

      {/*SEARCH */}

      <div className="my-properties-toolbar">

        <div className="my-properties-search">

          <span>🔍</span>

          <input
            type="text"
            placeholder="Search by title, location, city, type..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              className="search-clear-btn"
            >
              ✕
            </button>
          )}

        </div>

        <div className="my-properties-count">
          {filteredProperties.length} Properties
        </div>

      </div>

      {/*PROPERTY LIST*/}

      <div className="my-properties-list">
        {filteredProperties.length > 0 ? (
          filteredProperties.map((property) => (
            <div
              className="my-property-card"
              key={property._id}
            >

              {/*IMAGE*/}

              <div className="my-property-image">
       {property.images &&
           property.images.length > 0 &&
       property.images[0] ? (
                  <img
                src={property.images[0]}
            alt={property.title}
              onError={(e) => {
                  e.currentTarget.style.display =
                     "none";

                      e.currentTarget.parentElement.innerHTML =
                    "<span>🏠</span>";
                    }}
                  />

                ) : (

                  <span>🏠</span>

                )}

              </div>

              {/*INFORMATION*/}

              <div className="my-property-info">
                <div className="my-property-title-row">
                  <h2>
             {property.title}
                  </h2>
                  <span
                 className={`my-property-status ${
                      property.status || "available"
                    }`}
                  >
                    {property.status === "rented"
                      ? "Rented"
                      : property.status === "pending"
                      ? "Pending"
                      : "Available"}
                  </span>
                </div>
                <p>
                  📍 {property.location}
                  {property.city
                    ? `, ${property.city}`
                    : ""}
                </p>

                {/* FEATURES */}

                <div className="my-property-features">
                  <span>
                    🛏 {property.bedrooms || 0} BHK
                  </span>
                  <span>
                    🚿 {property.bathrooms || 0} Bathrooms
                  </span>
                  <span>
                    📐 {property.area || 0} sq.ft.
                  </span>
                  <span>
                    🏠 {property.propertyType}
                  </span>

                  <span>
                    🛋️ {property.furnished}
                  </span>
                </div>
                {/* EXTRA INFORMATION */}

                <div className="my-property-extra-info">

                  <p>
                    💰 Deposit: ₹
                    {Number(
                      property.deposit || 0
                    ).toLocaleString("en-IN")}
                  </p>

                  <p>
                    📌 Status:{" "}
                    {property.status || "available"}
                  </p>

                </div>

              </div>

              {/* rent */}

              <div className="my-property-rent">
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

              {/*ACTIONS*/}

              <div className="my-property-actions">
                <button
                  className="my-property-edit"
                  onClick={() =>
                    navigate(
                      `/owner/edit-property/${property._id}`
                    )
                  }
                >
                  ✏ Edit
                </button>
                <button
                  className="my-property-delete"
                  onClick={() =>
                    handleDelete(property._id)
                  }
                >
                  🗑 Delete
                </button>
              </div>

            </div>

          ))

        ) : (

          <div className="my-properties-empty">

            <div>🏠</div>

            <h2>
              {search
                ? "No Matching Properties"
                : "No Properties Found"}
            </h2>

            <p>
              {search
                ? `No property found for "${search}". Try another search.`
                : "You have not added any properties yet."}
            </p>

            {search ? (

              <button
                onClick={() => setSearch("")}
              >
                Clear Search
              </button>

            ) : (

              <button
                onClick={() =>
                  navigate("/owner/add-property")
                }
              >
                + Add Property
              </button>

            )}

          </div>

        )}

      </div>

    </div>
  );
}

export default MyProperties;