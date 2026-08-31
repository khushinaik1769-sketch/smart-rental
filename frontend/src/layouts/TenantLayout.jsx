import { NavLink, Outlet, useNavigate } from "react-router-dom";
function TenantLayout() {
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    alert("Logged out successfully!");
    navigate("/login");
  };
  return (
    <div className="tenant-layout">

      {/*SIDEBAr*/}
      <aside className="tenant-sidebar">
        {/* Logo */}
        <div className="tenant-sidebar-logo">
          <div className="tenant-logo-icon">
            R
          </div>
          <div>
            <h2>RentEasy</h2>
            <span>Tenant Portal</span>
          </div>
        </div>
        {/* User */}

        <div className="tenant-sidebar-user">
          <div className="tenant-sidebar-avatar">
            K
          </div>
          <div>
            <strong>Khushi Naik</strong>
            <span>Tenant</span>
          </div>
        </div>


        {/* Navigation */}
        <nav className="tenant-navigation">
          <p className="tenant-nav-title">
            MENU
          </p>
          <NavLink
            to="/tenant/dashboard"
            className={({ isActive }) =>
              isActive
                ? "tenant-nav-link active"
                : "tenant-nav-link"
            }
          >
            <span>🏠</span>
            Dashboard
          </NavLink>
          <NavLink
            to="/tenant/saved"
            className={({ isActive }) =>
              isActive
                ? "tenant-nav-link active"
                : "tenant-nav-link"
            }
          >
            <span>❤️</span>
            Saved Properties
          </NavLink>
          <NavLink
            to="/tenant/requests"
            className={({ isActive }) =>
              isActive
                ? "tenant-nav-link active"
                : "tenant-nav-link"
            }
          >
            <span>📩</span>
            My Requests
          </NavLink>
          <NavLink
            to="/tenant/bookings"
            className={({ isActive }) =>
              isActive
                ? "tenant-nav-link active"
                : "tenant-nav-link"
            }
          >
            <span>📅</span>
            My Bookings
          </NavLink>
          <p className="tenant-nav-title account-title">
            ACCOUNT
          </p>
          <NavLink
            to="/tenant/profile"
            className={({ isActive }) =>
              isActive
                ? "tenant-nav-link active"
                : "tenant-nav-link"
            }
          >
            <span>👤</span>
            Profile
          </NavLink>
        </nav>
        {/* Bottom */}
        <div className="tenant-sidebar-bottom">
          <button
            className="tenant-logout-btn"
            onClick={handleLogout}
          >
            <span>🚪</span>
            Logout
          </button>
        </div>
      </aside>


      {/*MAIN CONTENT*/}

      <main className="tenant-main-content">
        {/* Topbar */}
        <header className="tenant-topbar">
          <div>
            <span>
              Welcome back,
            </span>
            <strong>
              Khushi 👋
            </strong>
          </div>
          <div className="tenant-topbar-avatar">
            K
          </div>
        </header>
        {/* Page */}
        <div className="tenant-page-wrapper">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

export default TenantLayout;