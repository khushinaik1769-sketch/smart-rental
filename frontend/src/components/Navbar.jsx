import { Link, useNavigate } from "react-router-dom";
function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  let user = null;
  try {
    const storedUser = localStorage.getItem("user");//Gets the user information stored in localStorage.
    if (storedUser) {//check the user
      user = JSON.parse(storedUser);
    }
  } catch (error) {
    console.error("User data error:", error);
    user = null;
  }

  //logout

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  // admin login button style
  const adminLoginStyle = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "6px",
    minWidth: "150px",
    height: "50px",
    boxSizing: "border-box",
    padding: "0 20px",
    backgroundColor: "#111827",
    color: "#ffffff",
    border: "1px solid #111827",
    borderRadius: "10px",
    textDecoration: "none",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
  };
  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/*navbar logo*/}
        <Link to="/" className="logo">
          🏠 RentEasy
        </Link>


       {/*navigation link*/}
       <div className="nav-links">
         <Link to="/">
           Home
         </Link>
          <Link to="/properties">
            Properties
          </Link>
          <Link to="/about">
            About
          </Link>
          <Link to="/contact">
            Contact
          </Link>
        </div>


        {/*right side*/}
        <div className="nav-buttons">
        {token && user ? (
            <>
              {/*admin dashborad*/}
              {user.role === "admin" && (
                <Link
                  to="/admin/dashboard"
                  style={adminLoginStyle}
                >
                  🛡️ Admin
                </Link>
              )}


              {/*profile */}

              <button
                type="button"
                className="profile-btn"
                onClick={() =>
                  navigate("/profile")
                }
              >
                👤 {user.name || "Profile"}
              </button>


              {/*logout*/}
              <button
                type="button"
                className="logout-btn"
                onClick={handleLogout}
              >
                Logout
              </button>

            </>
          ) : (
            <>

              {/* login */}
              <Link
             to="/login"
       className="login-btn"
              >
                Login
              </Link>


              {/*register*/}
              <Link
                to="/register"
                className="register-btn"
              >
                Register
              </Link>
              {/*admin login*/}
              <Link
                to="/login"
                style={adminLoginStyle}
              >
              🛡️ Admin Login
              </Link>
            </>
          )}
     </div>
     </div>

    </nav>
  );
}
export default Navbar;