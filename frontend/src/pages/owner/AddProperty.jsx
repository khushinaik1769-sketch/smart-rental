import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../services/api";
function AddProperty() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    propertyType: "Apartment",
    location: "",
    city: "",
    address: "",
    bedrooms: "1",
    bathrooms: "1",
    area: "",
    rent: "",
    deposit: "",
    furnished: "Unfurnished",
    floor: "",
    parking: "Available",
    image: "",
  });
  const [loading, setLoading] = useState(false);

  // HANDLE INPUT CHANGE
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // HANDLE SUBMIT
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    // Basic validation
    if (
      !formData.title.trim() ||
      !formData.description.trim() ||
      !formData.propertyType ||
      !formData.location.trim() ||
      !formData.city.trim() ||
      !formData.rent
    ) {
      alert("Please fill all required fields.");
      return;
    }

    try {
      setLoading(true);

    
      // DATA MATCHING BACKEND PROPERTY SCHEMA

      const propertyData = {
        title: formData.title.trim(),
        description: formData.description.trim(),
        propertyType: formData.propertyType,
        rent: Number(formData.rent),
        deposit: Number(formData.deposit || 0),
        location: formData.location.trim(),
        city: formData.city.trim(),
        bedrooms: Number(formData.bedrooms),
        bathrooms: Number(formData.bathrooms),
        area: Number(formData.area || 0),
        furnished: formData.furnished,
        amenities: [],
        images: formData.image.trim()
          ? [formData.image.trim()]
          : [],
      };

      console.log(
        "Sending Property Data:",
        propertyData
      );

  
      // API REQUEST
      const response = await API.post(
        "/properties",
        propertyData
      );

      console.log(
        "Property Created:",
        response.data
      );

      alert("Property added successfully!");
      navigate("/owner/properties");
    } catch (error) {
      console.error(
        "Add Property Error:",
        error.response?.data || error.message
      );
      const message =
        error.response?.data?.message ||
        error.response?.data?.error ||
        "Failed to add property. Please try again.";
      alert(message);

    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="add-property-page">

      {/*header*/}

      <div className="add-property-header">
        <div>
          <p>OWNER PANEL</p>
          <h1>Add New Property</h1>
          <span>
            Add your rental property and make it
            available for tenants.
          </span>
        </div>

        <button
          type="button"
          className="add-property-back"
          onClick={() =>
            navigate("/owner/dashboard")
          }
        >
          ← Back to Dashboard
        </button>

      </div>

      {/* from*/}

      <form
        className="add-property-form"
        onSubmit={handleSubmit}
      >

        {/*basic information*/}

        <div className="add-property-section">
          <div className="add-property-section-title">
            <h2>Basic Information</h2>
            <p>
              Enter the basic details of your property.
            </p>
          </div>

          <div className="add-property-grid">
            {/* TITLE */}
            <div className="add-property-group full">
              <label>
                Property Title *
              </label>

              <input
                type="text"
                name="title"
                placeholder="Example: Modern 2 BHK Apartment"
                value={formData.title}
                onChange={handleChange}
                required
              />

            </div>

            {/* PROPERTY TYPE */}

            <div className="add-property-group">

              <label>
                Property Type *
              </label>

              <select
                name="propertyType"
                value={formData.propertyType}
                onChange={handleChange}
                required
              >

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

            {/* FURNISHED */}

            <div className="add-property-group">

              <label>
                Furnishing
              </label>

              <select
                name="furnished"
                value={formData.furnished}
                onChange={handleChange}
              >

                <option value="Unfurnished">
                  Unfurnished
                </option>

                <option value="Semi-Furnished">
                  Semi-Furnished
                </option>

                <option value="Furnished">
                  Furnished
                </option>

              </select>

            </div>

            {/* DESCRIPTION */}

            <div className="add-property-group full">

              <label>
                Description *
              </label>

              <textarea
                name="description"
                rows="5"
                placeholder="Describe your property..."
                value={formData.description}
                onChange={handleChange}
                required
              />

            </div>

          </div>

        </div>

        {/*LOCATION*/}

        <div className="add-property-section">

          <div className="add-property-section-title">

            <h2>Location Details</h2>

            <p>
              Tell tenants where your property is located.
            </p>

          </div>

          <div className="add-property-grid">

            {/* LOCATION */}

            <div className="add-property-group">

              <label>
                Area / Location *
              </label>

              <input
                type="text"
                name="location"
                placeholder="Example: Hinjewadi Phase 1"
                value={formData.location}
                onChange={handleChange}
                required
              />

            </div>

            {/* CITY */}

            <div className="add-property-group">

              <label>
                City *
              </label>

              <input
                type="text"
                name="city"
                placeholder="Example: Pune"
                value={formData.city}
                onChange={handleChange}
                required
              />

            </div>

            {/* ADDRESS */}

            <div className="add-property-group full">

              <label>
                Full Address
              </label>

              <input
                type="text"
                name="address"
                placeholder="Enter complete address"
                value={formData.address}
                onChange={handleChange}
              />

            </div>

          </div>

        </div>

        {/* ==========================================
            PROPERTY DETAILS
        ========================================== */}

        <div className="add-property-section">

          <div className="add-property-section-title">

            <h2>Property Details</h2>

            <p>
              Provide size and room information.
            </p>

          </div>

          <div className="add-property-grid">

            {/* BEDROOMS */}

            <div className="add-property-group">

              <label>
                Bedrooms
              </label>

              <select
                name="bedrooms"
                value={formData.bedrooms}
                onChange={handleChange}
              >

                <option value="1">
                  1 BHK
                </option>

                <option value="2">
                  2 BHK
                </option>

                <option value="3">
                  3 BHK
                </option>

                <option value="4">
                  4 BHK
                </option>

              </select>

            </div>

            {/* BATHROOMS */}

            <div className="add-property-group">

              <label>
                Bathrooms
              </label>

              <select
                name="bathrooms"
                value={formData.bathrooms}
                onChange={handleChange}
              >

                <option value="1">
                  1 Bathroom
                </option>

                <option value="2">
                  2 Bathrooms
                </option>

                <option value="3">
                  3 Bathrooms
                </option>

                <option value="4">
                  4 Bathrooms
                </option>

              </select>

            </div>

            {/* AREA */}

            <div className="add-property-group">

              <label>
                Area (sq.ft.)
              </label>

              <input
                type="number"
                name="area"
                placeholder="Example: 1050"
                value={formData.area}
                onChange={handleChange}
                min="0"
              />

            </div>

            {/* FLOOR */}

            <div className="add-property-group">

              <label>
                Floor
              </label>

              <input
                type="text"
                name="floor"
                placeholder="Example: 5th Floor"
                value={formData.floor}
                onChange={handleChange}
              />

            </div>

            {/* PARKING */}

            <div className="add-property-group">

              <label>
                Parking
              </label>

              <select
                name="parking"
                value={formData.parking}
                onChange={handleChange}
              >

                <option value="Available">
                  Available
                </option>

                <option value="Not Available">
                  Not Available
                </option>

              </select>

            </div>

          </div>

        </div>

        {/* ==========================================
            RENTAL PRICING
        ========================================== */}

        <div className="add-property-section">

          <div className="add-property-section-title">

            <h2>Rental Pricing</h2>

            <p>
              Set the monthly rent and security deposit.
            </p>

          </div>

          <div className="add-property-grid">

            {/* RENT */}

            <div className="add-property-group">

              <label>
                Monthly Rent (₹) *
              </label>

              <input
                type="number"
                name="rent"
                placeholder="Example: 18000"
                value={formData.rent}
                onChange={handleChange}
                min="1"
                required
              />

            </div>

            {/* DEPOSIT */}

            <div className="add-property-group">

              <label>
                Security Deposit (₹)
              </label>

              <input
                type="number"
                name="deposit"
                placeholder="Example: 50000"
                value={formData.deposit}
                onChange={handleChange}
                min="0"
              />

            </div>

          </div>

        </div>

        {/*IMAGE*/}

        <div className="add-property-section">

          <div className="add-property-section-title">

            <h2>Property Image</h2>

            <p>
              Paste a direct image URL.
            </p>

          </div>

          <div className="add-property-image-box">

            <div className="add-property-image-icon">
              🏠
            </div>

            <h3>
              Property Image
            </h3>

            <p>
              Paste the image URL below.
            </p>

            <input
              type="url"
              name="image"
              placeholder="https://example.com/property.jpg"
              value={formData.image}
              onChange={handleChange}
            />

          </div>

        </div>

        {/*ACTIONS*/}

        <div className="add-property-actions">

          <button
            type="button"
            className="add-property-cancel"
            onClick={() =>
              navigate("/owner/dashboard")
            }
            disabled={loading}
          >
            Cancel
          </button>

          <button
            type="submit"
            className="add-property-submit"
            disabled={loading}
          >
            {loading
              ? "Publishing..."
              : "✓ Publish Property"}
          </button>

        </div>

      </form>

    </div>
  );
}

export default AddProperty;