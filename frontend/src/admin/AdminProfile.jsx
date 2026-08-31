import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getProfile } from "../services/api";

function AdminProfile() {
  const navigate = useNavigate();
  const [admin, setAdmin] = useState(null);
  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const response = await getProfile();
      setAdmin(response.data?.user);
    } catch (error) {
      console.error(
        "Admin Profile Error:",
        error
      );

      const storedUser =
        localStorage.getItem("user");
      if (storedUser) {
        setAdmin(
          JSON.parse(storedUser)
        );
      }
    }
  };
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="admin-profile-page">
      <div className="admin-profile-container">
        {/* BACK */}
        <button
          className="admin-back-btn"
          onClick={() =>
            navigate("/admin/dashboard")
          }
        >
          ← Back to Dashboard
        </button>

        {/* PROFILE CARD */}

        <div className="admin-profile-card">
          <div className="admin-profile-top">
            <div className="admin-big-avatar">
              🛡️
            </div>
            <div>
              <span className="admin-profile-label">
                ADMIN PROFILE
              </span>
              <h1>
                {admin?.name ||
                  "Administrator"}
              </h1>
              <p>
                Smart Rental Administrator
              </p>
            </div>
          </div>
          {/* INFORMATION */}

          <div className="admin-information">
            <div className="admin-info-box">
              <span className="admin-info-icon">
                👤
              </span>
              <div>

                <label>
                  Name
                </label>
                <strong>
                  {admin?.name ||
                    "-"}
                </strong>
              </div>
            </div>
            <div className="admin-info-box">
              <span className="admin-info-icon">
                📧
              </span>
              <div>
                <label>
                  Email
                </label>

                <strong>
                  {admin?.email ||
                    "-"}
                </strong>

              </div>

            </div>


            <div className="admin-info-box">

              <span className="admin-info-icon">
                📱
              </span>

              <div>

                <label>
                  Phone
                </label>

                <strong>
                  {admin?.phone ||
                    "-"}
                </strong>

              </div>

            </div>


            <div className="admin-info-box">

              <span className="admin-info-icon">
                🛡️
              </span>

              <div>

                <label>
                  Role
                </label>

                <strong>
                  {admin?.role ||
                    "admin"}
                </strong>

              </div>

            </div>

          </div>


          {/* LOGOUT */}

          <button
            className="admin-profile-logout"
            onClick={handleLogout}
          >
            🚪 Logout
          </button>

        </div>

      </div>


      {/* =================================================
          CSS
      ================================================= */}

      <style>{`

        .admin-profile-page {
          min-height: 100vh;
          background: #f4f7fc;
          padding: 45px;
          font-family: Arial, sans-serif;
        }

        .admin-profile-container {
          max-width: 1100px;
          margin: auto;
        }

        .admin-back-btn {
          border: none;
          background: #111827;
          color: white;

          padding: 12px 20px;

          border-radius: 9px;

          font-size: 14px;
          font-weight: 700;

          cursor: pointer;

          margin-bottom: 25px;
        }

        .admin-profile-card {
          background: white;

          border-radius: 24px;

          padding: 40px;

          box-shadow:
            0 15px 40px
            rgba(15, 23, 42, 0.08);
        }

        .admin-profile-top {
          display: flex;
          align-items: center;
          gap: 25px;

          padding-bottom: 35px;

          border-bottom:
            1px solid #e5e7eb;
        }

        .admin-big-avatar {
          width: 100px;
          height: 100px;

          border-radius: 50%;

          background: #111827;

          display: flex;
          align-items: center;
          justify-content: center;

          font-size: 45px;

          flex-shrink: 0;
        }

        .admin-profile-label {
          color: #5146e5;

          font-size: 13px;
          font-weight: 800;

          letter-spacing: 4px;
        }

        .admin-profile-top h1 {
          margin: 8px 0 5px;

          font-size: 38px;

          color: #111827;
        }

        .admin-profile-top p {
          margin: 0;

          color: #64748b;

          font-size: 17px;
        }

        .admin-information {
          display: grid;

          grid-template-columns:
            repeat(2, 1fr);

          gap: 20px;

          margin-top: 30px;
        }

        .admin-info-box {
          min-height: 105px;

          background: #f8fafc;

          border: 1px solid #e2e8f0;

          border-radius: 16px;

          padding: 22px;

          display: flex;

          align-items: center;

          gap: 17px;
        }

        .admin-info-icon {
          width: 50px;
          height: 50px;

          background: #eef2ff;

          border-radius: 13px;

          display: flex;
          align-items: center;
          justify-content: center;

          font-size: 23px;

          flex-shrink: 0;
        }

        .admin-info-box label {
          display: block;

          color: #64748b;

          font-size: 14px;

          margin-bottom: 6px;
        }

        .admin-info-box strong {
          display: block;

          color: #111827;

          font-size: 17px;

          word-break: break-word;
        }

        .admin-profile-logout {
          margin-top: 30px;

          width: 100%;

          height: 52px;

          border: none;

          border-radius: 11px;

          background: #111827;

          color: white;

          font-size: 16px;
          font-weight: 700;

          cursor: pointer;
        }

        .admin-profile-logout:hover {
          background: #1f2937;
        }

        @media (max-width: 700px) {

          .admin-profile-page {
            padding: 20px;
          }

          .admin-profile-card {
            padding: 25px;
          }

          .admin-profile-top {
            align-items: flex-start;
          }

          .admin-profile-top h1 {
            font-size: 28px;
          }

          .admin-information {
            grid-template-columns: 1fr;
          }

        }

      `}</style>

    </div>
  );
}

export default AdminProfile;