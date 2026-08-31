import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { verifyEmail, resendOTP } from "../../services/api";
function VerifyOTP() {
  const navigate = useNavigate();
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const email = localStorage.getItem("verifyEmail");

  // VERIFY OTP
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) {
      alert("Email not found. Please register again.");
      navigate("/register");
      return;
    }
    if (!/^\d{6}$/.test(otp)) {
      alert("Please enter a valid 6-digit OTP");
      return;
    }
    try {
      setLoading(true);
      const response = await verifyEmail({
        email: email,
        otp: otp,
      });
      if (response.data.success) {
        alert(
          "Email verified successfully! Please login."
        );
        // Remove temporary verification email
        localStorage.removeItem("verifyEmail");
        // Go to Login
        navigate("/login");
      }
    } catch (error) {
      console.error("Verify OTP Error:", error);
      alert(
        error.response?.data?.message ||
          "Invalid OTP. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };
  // RESEND OTP
  const handleResend = async () => {
    if (!email) {
      alert("Email not found. Please register again.");
      navigate("/register");
      return;
    }
    try {
      setResending(true);
      const response = await resendOTP({
        email: email,
      });
      if (response.data.success) {
        setOtp("");
        alert("New OTP sent to your email.");
      }
    } catch (error) {
      console.error("Resend OTP Error:", error);
      alert(
        error.response?.data?.message ||
          "Could not resend OTP."
      );
    } finally {
      setResending(false);
    }
  };
  return (
    <div className="auth-page">
      <div className="verify-container">
        {/* Icon */}
        <div className="verify-icon">
          📧
        </div>
        {/* Heading */}
        <h1>Verify Your Email</h1>
        <p>
          Enter the 6-digit OTP sent to your email.
        </p>
        {/* Email */}
        {email && (
          <p>
            <strong>{email}</strong>
          </p>
        )}
        {/* OTP Form */}
        <form onSubmit={handleSubmit}>
          <input
            className="otp-input"
            type="text"
            inputMode="numeric"
            maxLength="6"
            placeholder="000000"
            value={otp}
            onChange={(e) => {
              const value = e.target.value
                .replace(/\D/g, "")
                .slice(0, 6);

              setOtp(value);
            }}
            required
          />
          <button
            type="submit"
            className="auth-btn"
            disabled={loading || otp.length !== 6}
          >
            {loading
              ? "Verifying..."
              : "Verify OTP"}
          </button>
        </form>
        {/* Resend */}
        <button
          type="button"
          className="resend-btn"
          onClick={handleResend}
          disabled={resending}
        >
          {resending
            ? "Sending..."
            : "Resend OTP"}
        </button>

        {/* Back to Register */}
        <button
          type="button"
          className="back-home"
          onClick={() => navigate("/register")}
        >
          ← Back to Register
        </button>
      </div>
    </div>
  );
}

export default VerifyOTP;