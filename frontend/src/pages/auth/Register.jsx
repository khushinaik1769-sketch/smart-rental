import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../../services/api";
function Register() {
  const navigate = useNavigate();
  const [role, setRole] = useState("tenant");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });
  const [loading, setLoading] = useState(false);
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Password validation
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    // Phone validation
    if (!/^[0-9]{10}$/.test(formData.phone)) {
      alert("Please enter a valid 10-digit phone number.");
      return;
    }
    // Password length
    if (formData.password.length < 6) {
      alert("Password must be at least 6 characters.");
      return;
    }
    try {
      setLoading(true);
      const response = await registerUser({
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone,
        password: formData.password,
        role: role,
      });
      if (response.data.success) {
        // Save email for OTP verification
        localStorage.setItem(
          "verifyEmail",
          formData.email.trim()
        );
        alert(
          "Registration successful! OTP has been sent to your email."
        );
        navigate("/verify-otp");
      }
    } catch (error) {
      console.error("Register Error:", error);
      alert(
        error.response?.data?.message ||
          "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="auth-page">
      <div className="auth-container register-container">
        {/* Header */}
        <div className="auth-header">
          <div className="auth-logo">
            🏠
          </div>
          <h1>Create Account</h1>
          <p>
            Join RentEasy and find your perfect place.
          </p>
        </div>
        {/* Role Selection */}
        <div className="role-selection">
          {/* Tenant */}
          <button
            type="button"
            className={
              role === "tenant"
                ? "role-card active"
                : "role-card"
            }
            onClick={() => setRole("tenant")}
          >
            <span>👤</span>
            <strong>Tenant</strong>
            <small>
              I want to find a property
            </small>
          </button>
          {/* Owner */}
          <button
            type="button"
            className={
              role === "owner"
                ? "role-card active"
                : "role-card"
            }
            onClick={() => setRole("owner")}
          >
            <span>🏢</span>
            <strong>Owner</strong>
            <small>
              I want to list my property
            </small>
          </button>
        </div>
        {/* Register Form */}
        <form
          onSubmit={handleSubmit}
          className="auth-form"
        >

          {/* Full Name */}
          <div className="form-group">
            <label>Full Name</label>

            <input
              type="text"
              name="name"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          {/* Email */}
          <div className="form-group">
            <label>Email Address</label>

            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          {/* Phone */}
          <div className="form-group">
            <label>Phone Number</label>

            <input
              type="tel"
              name="phone"
              placeholder="Enter 10-digit phone number"
              value={formData.phone}
              onChange={handleChange}
              maxLength="10"
              required
            />
          </div>

          {/* Password */}
          <div className="form-row">

            <div className="form-group">
              <label>Password</label>

              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            {/* Confirm Password */}
            <div className="form-group">
              <label>Confirm Password</label>

              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />
            </div>

          </div>

          {/* Submit */}
          <button
            type="submit"
            className="auth-btn"
            disabled={loading}
          >
            {loading
              ? "Creating Account..."
              : "Create Account"}
          </button>

        </form>

        {/* Footer */}
        <div className="auth-footer">

          <p>
            Already have an account?{" "}
            <Link to="/login">
              Login
            </Link>
          </p>

          <Link
            to="/"
            className="back-home"
          >
            ← Back to Home
          </Link>

        </div>

      </div>
    </div>
  );
}

export default Register;