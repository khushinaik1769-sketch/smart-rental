import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function EditProperty() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [formData, setFormData] = useState({
    title: "Modern 2 BHK Apartment",
    description:
      "Beautiful and comfortable apartment located in a prime area.",
    location: "Hinjewadi Phase 1, Pune",
    address: "Hinjewadi Phase 1, Pune",
    type: "Apartment",
    bedrooms: "2",
    bathrooms: "2",
    area: "1050",
    rent: "18000",
    deposit: "50000",
    furnishing: "Fully Furnished",
    floor: "5th Floor",
    parking: "Available",
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=80",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Updated Property:", {
      id,
      ...formData,
    });
    alert("Property updated successfully!");
    navigate("/owner/properties");
  };

  return (
    <div className="edit-property-page">

      {/*HEADER*/}

      <div className="edit-property-header">
        <div>
          <p>OWNER PANEL</p>
          <h1>
            Edit Property
          </h1>
          <span>
            Update your property information.
          </span>
        </div>

        <button
          className="edit-property-back"
          onClick={() => navigate("/owner/properties")}
        >
          ← Back to Properties
        </button>

      </div>


      {/*FORM*/}

      <form
        className="edit-property-form"
        onSubmit={handleSubmit}
      >
        {/* BASIC INFORMATION */}
        <div className="edit-property-section">
          <div className="edit-property-section-title">
            <h2>
              Basic Information
            </h2>

            <p>
              Update the basic information of your property.
            </p>

          </div>


          <div className="edit-property-grid">
            <div className="edit-property-group full">
              <label>
                Property Title *
              </label>

              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
              />

            </div>
            <div className="edit-property-group">

              <label>
                Property Type
              </label>

              <select
                name="type"
                value={formData.type}
                onChange={handleChange}
              >
                <option value="Apartment">
                  Apartment
                </option>

                <option value="House">
                  House
                </option>

                <option value="Studio">
                  Studio
                </option>

                <option value="Villa">
                  Villa
                </option>
              </select>

            </div>


            <div className="edit-property-group">

              <label>
                Furnishing
              </label>

              <select
                name="furnishing"
                value={formData.furnishing}
                onChange={handleChange}
              >
                <option value="Unfurnished">
                  Unfurnished
                </option>

                <option value="Semi Furnished">
                  Semi Furnished
                </option>

                <option value="Fully Furnished">
                  Fully Furnished
                </option>
              </select>

            </div>


            <div className="edit-property-group full">

              <label>
                Description *
              </label>

              <textarea
                name="description"
                rows="5"
                value={formData.description}
                onChange={handleChange}
                required
              />

            </div>

          </div>

        </div>


        {/* LOCATION */}

        <div className="edit-property-section">

          <div className="edit-property-section-title">

            <h2>
              Location Details
            </h2>

            <p>
              Update your property location.
            </p>

          </div>


          <div className="edit-property-grid">

            <div className="edit-property-group">

              <label>
                City / Area *
              </label>

              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                required
              />

            </div>


            <div className="edit-property-group">

              <label>
                Full Address *
              </label>

              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                required
              />

            </div>

          </div>

        </div>


        {/* PROPERTY DETAILS */}

        <div className="edit-property-section">

          <div className="edit-property-section-title">

            <h2>
              Property Details
            </h2>

            <p>
              Update room and property information.
            </p>

          </div>


          <div className="edit-property-grid">

            <div className="edit-property-group">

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


            <div className="edit-property-group">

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


            <div className="edit-property-group">

              <label>
                Area (sq.ft.) *
              </label>

              <input
                type="number"
                name="area"
                value={formData.area}
                onChange={handleChange}
                required
              />

            </div>


            <div className="edit-property-group">

              <label>
                Floor
              </label>

              <input
                type="text"
                name="floor"
                value={formData.floor}
                onChange={handleChange}
              />

            </div>


            <div className="edit-property-group">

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


        {/* RENT */}

        <div className="edit-property-section">

          <div className="edit-property-section-title">

            <h2>
              Rental Pricing
            </h2>

            <p>
              Update rent and security deposit.
            </p>

          </div>


          <div className="edit-property-grid">

            <div className="edit-property-group">

              <label>
                Monthly Rent (₹) *
              </label>

              <input
                type="number"
                name="rent"
                value={formData.rent}
                onChange={handleChange}
                required
              />

            </div>


            <div className="edit-property-group">

              <label>
                Security Deposit (₹) *
              </label>

              <input
                type="number"
                name="deposit"
                value={formData.deposit}
                onChange={handleChange}
                required
              />

            </div>

          </div>

        </div>


        {/* IMAGE */}

        <div className="edit-property-section">

          <div className="edit-property-section-title">

            <h2>
              Property Image
            </h2>

            <p>
              Update your property image URL.
            </p>

          </div>


          <div className="edit-property-image-preview">

            <img
              src={formData.image}
              alt="Property"
            />

          </div>


          <div className="edit-property-group">

            <label>
              Image URL
            </label>

            <input
              type="text"
              name="image"
              value={formData.image}
              onChange={handleChange}
            />

          </div>

        </div>


        {/* ACTIONS */}

        <div className="edit-property-actions">

          <button
            type="button"
            className="edit-property-cancel"
            onClick={() =>
              navigate("/owner/properties")
            }
          >
            Cancel
          </button>

          <button
            type="submit"
            className="edit-property-submit"
          >
            ✓ Update Property
          </button>

        </div>

      </form>

    </div>
  );
}

export default EditProperty;