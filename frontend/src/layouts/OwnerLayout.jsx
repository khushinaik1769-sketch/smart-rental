import { NavLink, Outlet, useNavigate } from "react-router-dom";
function OwnerLayout() {
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    alert("Logged out successfully!");
    navigate("/login");
  };
  return (
    <div className="owner-layout">
      {/*SIDEBAR*/}
      <aside className="owner-sidebar">
        {/* Logo */}
        <div className="owner-sidebar-logo">
          <div className="owner-logo-icon">
            R
          </div>
          <div>
            <h2>RentEasy</h2>
            <span>Owner Portal</span>
          </div>
        </div>
        {/* Owner */}

        <div className="owner-sidebar-user">
          <div className="owner-sidebar-avatar">
            O
          </div>
          <div>
            <strong>Property Owner</strong>
            <span>Owner</span>
          </div>
        </div>
        {/* Navigation */}
        <nav className="owner-navigation">
          <p className="owner-nav-title">
            MENU
          </p>
          {/* Dashboard */}
          <NavLink
            to="/owner/dashboard"
            className={({ isActive }) =>
              isActive
                ? "owner-nav-link active"
                : "owner-nav-link"
            }
          >
            <span>🏠</span>
            Dashboard
          </NavLink>

          {/* Add Property */}
          <NavLink
            to="/owner/add-property"
            className={({ isActive }) =>
              isActive
                ? "owner-nav-link active"
                : "owner-nav-link"
            }
          >
            <span>➕</span>
            Add Property
          </NavLink>
<NavLink
  to="/owner/edit-property"
  className={({ isActive }) =>
    isActive
      ? "owner-nav-link active"
      : "owner-nav-link"
  }
>
  <span>✏️</span>
  Edit Property
</NavLink>

          {/* My Properties */}
          <NavLink
            to="/owner/properties"
            className={({ isActive }) =>
              isActive
                ? "owner-nav-link active"
                : "owner-nav-link"
            }
          >
            <span>🏘️</span>
            My Properties
          </NavLink>

          {/* Booking Requests */}
          <NavLink
            to="/owner/requests"
            className={({ isActive }) =>
              isActive
                ? "owner-nav-link active"
                : "owner-nav-link"
            }
          >
            <span>📩</span>
            Booking Requests
          </NavLink>

          {/* Account */}
          <p className="owner-nav-title owner-account-title">
            ACCOUNT
          </p>
          <NavLink
            to="/owner/profile"
            className={({ isActive }) =>
              isActive
                ? "owner-nav-link active"
                : "owner-nav-link"
            }
          >
            <span>👤</span>
            Profile
          </NavLink>

        </nav>


        {/* Logout */}
        <div className="owner-sidebar-bottom">
          <button
            className="owner-logout-btn"
            onClick={handleLogout}
          >
            <span>🚪</span>
            Logout
          </button>
        </div>
      </aside>

      {/*MAIN*/}

      <main className="owner-main-content">
        {/* Topbar */}
        <header className="owner-topbar">
          <div>
            <span>
              Welcome back,
            </span>
            <strong>
              Owner 👋
            </strong>
          </div>
          <div className="owner-topbar-avatar">
            O
          </div>
        </header>
        {/* Page Content */}
        <div className="owner-page-wrapper">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

export default OwnerLayout;