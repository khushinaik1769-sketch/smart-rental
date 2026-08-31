import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../../services/api";
function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const handleLogin = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }
    try {
      setLoading(true);
      const response = await loginUser({
        email: email.trim(),
        password,
      });
      const data = response.data;
      if (data.success) {
        
        // SAVE JWT TOKEN
        localStorage.setItem(
          "token",
          data.token
        );

        // SAVE USER INFORMATION
        localStorage.setItem(
          "user",
          JSON.stringify(data.user)
        );
        alert("Login successful!");

        // ROLE BASED REDIRECT
        if (data.user.role === "admin") {
          navigate("/admin/dashboard");
        } else if (
          data.user.role === "owner"
        ) {
          navigate("/owner/dashboard");
        } else {
          navigate("/tenant/dashboard");
        }
      }
    } catch (error) {
      console.error(
        "Login Error:",
        error
      );
      alert(
        error.response?.data?.message ||
          "Login failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="login-container">
      <div className="login-card">
        <h2>
          Welcome Back 👋
        </h2>
        <p>
          Login to your RentEasy account
        </p>
        <form onSubmit={handleLogin}>

          {/*EMAIL*/}

          <div className="form-group">
            <label>
              Email
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) =>
                setEmail(
                  e.target.value
                )
              }
              required
            />
          </div>

          {/*PASSWORd*/}

          <div className="form-group">
            <label>
              Password
            </label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) =>
                setPassword(
                  e.target.value
                )
              }
              required
            />
          </div>

          {/*LOGIN BUTTON*/}
          <button
            type="submit"
            className="login-submit-btn"
            disabled={loading}
          >
            {loading
              ? "Logging in..."
              : "Login"}
          </button>
        </form>
        <p className="register-text">
          Don't have an account?{" "}
          <span
            onClick={() =>
              navigate("/register")
            }
          >
            Register
          </span>
        </p>
      </div>
    </div>
  );
}
export default Login;