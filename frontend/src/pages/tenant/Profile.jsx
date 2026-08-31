import { useState } from "react";

function Profile() {
  const [isEditing, setIsEditing] = useState(false);

  const [profile, setProfile] = useState({
    name: "Tenant User",
    email: "tenant@example.com",
    phone: "9876543210",
    city: "Pune",
    address: "Pune, Maharashtra",
    occupation: "Software Developer",
    bio: "Looking for a comfortable rental home in Pune.",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setProfile({
      ...profile,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setIsEditing(false);

    alert("Profile updated successfully!");

    console.log("Updated Profile:", profile);
  };

  return (
    <div className="tenant-profile-page">

      {/* =========================
          HEADER
      ========================= */}

      <div className="tenant-profile-header">

        <div>
          <p>ACCOUNT SETTINGS</p>

          <h1>
            My Profile
          </h1>

          <span>
            Manage your personal information and account details.
          </span>
        </div>

        {!isEditing && (
          <button
            className="tenant-profile-edit-btn"
            onClick={() => setIsEditing(true)}
          >
            ✏️ Edit Profile
          </button>
        )}

      </div>


      {/* =========================
          PROFILE CARD
      ========================= */}

      <div className="tenant-profile-card">

        <div className="tenant-profile-top">

          <div className="tenant-profile-avatar">
            {profile.name.charAt(0).toUpperCase()}
          </div>

          <div className="tenant-profile-info">

            <h2>
              {profile.name}
            </h2>

            <p>
              Tenant
            </p>

            <span>
              📍 {profile.city}
            </span>

          </div>

        </div>


        <div className="tenant-profile-divider" />


        {/* =========================
            FORM
        ========================= */}

        <form onSubmit={handleSubmit}>

          <div className="tenant-profile-section">

            <h3>
              Personal Information
            </h3>

            <p>
              Keep your personal information up to date.
            </p>

          </div>


          <div className="tenant-profile-grid">

            {/* NAME */}

            <div className="tenant-profile-group">

              <label>
                Full Name
              </label>

              <input
                type="text"
                name="name"
                value={profile.name}
                onChange={handleChange}
                disabled={!isEditing}
              />

            </div>


            {/* EMAIL */}

            <div className="tenant-profile-group">

              <label>
                Email Address
              </label>

              <input
                type="email"
                name="email"
                value={profile.email}
                onChange={handleChange}
                disabled={!isEditing}
              />

            </div>


            {/* PHONE */}

            <div className="tenant-profile-group">

              <label>
                Phone Number
              </label>

              <input
                type="tel"
                name="phone"
                value={profile.phone}
                onChange={handleChange}
                disabled={!isEditing}
              />

            </div>


            {/* CITY */}

            <div className="tenant-profile-group">

              <label>
                City
              </label>

              <input
                type="text"
                name="city"
                value={profile.city}
                onChange={handleChange}
                disabled={!isEditing}
              />

            </div>


            {/* OCCUPATION */}

            <div className="tenant-profile-group">

              <label>
                Occupation
              </label>

              <input
                type="text"
                name="occupation"
                value={profile.occupation}
                onChange={handleChange}
                disabled={!isEditing}
              />

            </div>


            {/* ADDRESS */}

            <div className="tenant-profile-group">

              <label>
                Address
              </label>

              <input
                type="text"
                name="address"
                value={profile.address}
                onChange={handleChange}
                disabled={!isEditing}
              />

            </div>


            {/* BIO */}

            <div className="tenant-profile-group tenant-profile-full">

              <label>
                About You
              </label>

              <textarea
                name="bio"
                rows="5"
                value={profile.bio}
                onChange={handleChange}
                disabled={!isEditing}
              />

            </div>

          </div>


          {/* ACTION BUTTONS */}

          {isEditing && (

            <div className="tenant-profile-actions">

              <button
                type="button"
                className="tenant-profile-cancel"
                onClick={() => setIsEditing(false)}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="tenant-profile-save"
              >
                ✓ Save Changes
              </button>

            </div>

          )}

        </form>

      </div>


      {/* =========================
          RENTAL PREFERENCES
      ========================= */}

      <div className="tenant-preferences-card">

        <div>
          <h2>
            Rental Preferences
          </h2>

          <p>
            Your preferred rental requirements.
          </p>
        </div>

        <div className="tenant-preferences-grid">

          <div>
            <span>
              PREFERRED CITY
            </span>

            <strong>
              Pune
            </strong>
          </div>

          <div>
            <span>
              PROPERTY TYPE
            </span>

            <strong>
              Apartment
            </strong>
          </div>

          <div>
            <span>
              BEDROOMS
            </span>

            <strong>
              1 - 2 BHK
            </strong>
          </div>

          <div>
            <span>
              BUDGET
            </span>

            <strong>
              ₹10,000 - ₹25,000
            </strong>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Profile;