import { useState } from "react";
import { useNavigate } from "react-router-dom";

function OwnerProfile() {
  const navigate = useNavigate();

  const [profile, setProfile] = useState({
    name: "Rahul Patil",
    email: "rahul@example.com",
    phone: "9876543210",
    city: "Pune",
    address: "Hinjewadi, Pune",
    bio: "Property owner providing comfortable rental homes.",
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

    console.log("Updated Owner Profile:", profile);

    alert("Profile updated successfully!");
  };

  return (
    <div className="owner-profile-page">

      {/* HEADER */}

      <div className="owner-profile-header">

        <div>
          <p>OWNER PANEL</p>

          <h1>
            My Profile
          </h1>

          <span>
            Manage your personal information.
          </span>
        </div>

        <button
          className="owner-profile-back"
          onClick={() => navigate("/owner/dashboard")}
        >
          ← Dashboard
        </button>

      </div>


      {/* PROFILE CARD */}

      <div className="owner-profile-layout">

        {/* LEFT PROFILE */}

        <div className="owner-profile-card">

          <div className="owner-profile-avatar">
            R
          </div>

          <h2>
            {profile.name}
          </h2>

          <p>
            Property Owner
          </p>

          <div className="owner-profile-line"></div>

          <div className="owner-profile-info">

            <div>
              <span>📧</span>
              <p>{profile.email}</p>
            </div>

            <div>
              <span>📱</span>
              <p>{profile.phone}</p>
            </div>

            <div>
              <span>📍</span>
              <p>{profile.city}</p>
            </div>

          </div>

        </div>


        {/* RIGHT FORM */}

        <form
          className="owner-profile-form"
          onSubmit={handleSubmit}
        >

          <div className="owner-profile-form-title">

            <h2>
              Personal Information
            </h2>

            <p>
              Update your account details.
            </p>

          </div>


          <div className="owner-profile-grid">

            {/* NAME */}

            <div className="owner-profile-group">

              <label>
                Full Name
              </label>

              <input
                type="text"
                name="name"
                value={profile.name}
                onChange={handleChange}
                required
              />

            </div>


            {/* EMAIL */}

            <div className="owner-profile-group">

              <label>
                Email Address
              </label>

              <input
                type="email"
                name="email"
                value={profile.email}
                onChange={handleChange}
                required
              />

            </div>


            {/* PHONE */}

            <div className="owner-profile-group">

              <label>
                Phone Number
              </label>

              <input
                type="tel"
                name="phone"
                value={profile.phone}
                onChange={handleChange}
                maxLength="10"
                required
              />

            </div>


            {/* CITY */}

            <div className="owner-profile-group">

              <label>
                City
              </label>

              <input
                type="text"
                name="city"
                value={profile.city}
                onChange={handleChange}
              />

            </div>


            {/* ADDRESS */}

            <div className="owner-profile-group full">

              <label>
                Address
              </label>

              <input
                type="text"
                name="address"
                value={profile.address}
                onChange={handleChange}
              />

            </div>


            {/* BIO */}

            <div className="owner-profile-group full">

              <label>
                About You
              </label>

              <textarea
                name="bio"
                rows="5"
                value={profile.bio}
                onChange={handleChange}
              />

            </div>

          </div>


          {/* ACTIONS */}

          <div className="owner-profile-actions">

            <button
              type="button"
              className="owner-profile-cancel"
              onClick={() =>
                navigate("/owner/dashboard")
              }
            >
              Cancel
            </button>

            <button
              type="submit"
              className="owner-profile-save"
            >
              ✓ Save Changes
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default OwnerProfile;