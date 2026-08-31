import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getProfile } from "../services/api";

function Profile() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // ==========================================
  // GET PROFILE FROM BACKEND
  // ==========================================

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      setLoading(false);
      return;
    }

    const fetchProfile = async () => {
      try {
        const response = await getProfile();

        console.log(
          "Profile API Response:",
          response.data
        );

        // Backend response:
        // {
        //   success: true,
        //   user: {...}
        // }

        const profileUser = response.data?.user;

        if (profileUser) {
          setUser(profileUser);

          // Latest profile information save
          localStorage.setItem(
            "user",
            JSON.stringify(profileUser)
          );
        }
      } catch (error) {
        console.error(
          "Profile Error:",
          error.response?.data || error.message
        );

        // If API fails, use localStorage data
        const savedUser = localStorage.getItem("user");

        if (savedUser) {
          try {
            setUser(JSON.parse(savedUser));
          } catch (parseError) {
            console.error(
              "User Parse Error:",
              parseError
            );
          }
        }
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  // ==========================================
  // CHECK LOGIN
  // ==========================================

  const token = localStorage.getItem("token");

  if (!token) {
    return (
      <div className="profile-container">
        <div className="profile-card">

          <div className="profile-icon">
            👤
          </div>

          <h2>Please Login First</h2>

          <p>
            You need to login to view your profile.
          </p>

          <button
            className="profile-action-btn"
            onClick={() => navigate("/login")}
          >
            Login
          </button>

        </div>
      </div>
    );
  }

  // ==========================================
  // LOADING
  // ==========================================

  if (loading) {
    return (
      <div className="profile-container">
        <div className="profile-card">

          <div className="profile-icon">
            👤
          </div>

          <h2>Loading Profile...</h2>

          <p>
            Please wait while we load your profile.
          </p>

        </div>
      </div>
    );
  }

  // ==========================================
  // USER NOT FOUND
  // ==========================================

  if (!user) {
    return (
      <div className="profile-container">
        <div className="profile-card">

          <div className="profile-icon">
            👤
          </div>

          <h2>Profile Not Found</h2>

          <p>
            Please login again to view your profile.
          </p>

          <button
            className="profile-action-btn"
            onClick={() => navigate("/login")}
          >
            Login
          </button>

        </div>
      </div>
    );
  }

  // ==========================================
  // LOGOUT
  // ==========================================

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");
  };

  // ==========================================
  // ROLE DISPLAY
  // ==========================================

  const role =
    user.role
      ? user.role.charAt(0).toUpperCase() +
        user.role.slice(1)
      : "User";

  // ==========================================
  // PROFILE UI
  // ==========================================

  return (
    <div className="profile-container">

      <div className="profile-card">

        {/* ==========================================
            PROFILE ICON
        ========================================== */}

        <div className="profile-icon">
          👤
        </div>


        {/* ==========================================
            NAME
        ========================================== */}

        <h2>
          {user.name || "User"}
        </h2>


        {/* ==========================================
            EMAIL
        ========================================== */}

        <p>
          <strong>Email:</strong>{" "}
          {user.email || "Not available"}
        </p>


        {/* ==========================================
            PHONE
        ========================================== */}

        <p>
          <strong>Phone:</strong>{" "}
          {user.phone || "Not available"}
        </p>


        {/* ==========================================
            ROLE
        ========================================== */}

        <p>
          <strong>Role:</strong>{" "}

          <span className="role">
            {role}
          </span>
        </p>


        {/* ==========================================
            TENANT ACTIONS
        ========================================== */}

        {user.role === "tenant" && (
          <div className="profile-actions">

            <button
              onClick={() =>
                navigate("/tenant/dashboard")
              }
            >
              🏠 Tenant Dashboard
            </button>

            <button
              onClick={() =>
                navigate("/tenant/requests")
              }
            >
              📋 My Requests
            </button>

            <button
              onClick={() =>
                navigate("/tenant/bookings")
              }
            >
              📅 My Bookings
            </button>

            <button
              onClick={() =>
                navigate("/tenant/saved")
              }
            >
              ❤️ Saved Properties
            </button>

          </div>
        )}


        {/* ==========================================
            OWNER ACTIONS
        ========================================== */}

        {user.role === "owner" && (
          <div className="profile-actions">

            <button
              onClick={() =>
                navigate("/owner/dashboard")
              }
            >
              🏠 Owner Dashboard
            </button>

            <button
              onClick={() =>
                navigate("/owner/properties")
              }
            >
              🏘️ My Properties
            </button>

            <button
              onClick={() =>
                navigate("/owner/add-property")
              }
            >
              ➕ Add Property
            </button>

            <button
              onClick={() =>
                navigate("/owner/requests")
              }
            >
              📋 Booking Requests
            </button>

          </div>
        )}


        {/* ==========================================
            LOGOUT
        ========================================== */}

        <button
          className="logout-btn"
          onClick={handleLogout}
        >
          Logout
        </button>

      </div>

    </div>
  );
}

export default Profile;