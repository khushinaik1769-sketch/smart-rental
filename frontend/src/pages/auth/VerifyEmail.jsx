import { Link, useNavigate } from "react-router-dom";

function VerifyEmail() {
  const navigate = useNavigate();
  return (
    <div className="auth-page">
      <div className="verify-container">
        <div className="verify-icon">
          📧
        </div>
        <h1>Check Your Email</h1>
        <p>
          We've sent a verification link to your
          email address.
        </p>
        <button
          className="auth-btn"
          onClick={() => navigate("/verify-otp")}
        >
          Continue
        </button>
        <button className="resend-btn">
          Resend Email
        </button>
        <Link to="/login" className="back-home">
          ← Back to Login
        </Link>
      </div>
    </div>
  );
}

export default VerifyEmail;