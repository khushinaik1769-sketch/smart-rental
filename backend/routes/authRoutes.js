const express = require("express");
const router = express.Router();

const {
  registerUser,
  verifyEmailOTP,
  resendEmailOTP,
  loginUser,
  getProfile,
} = require("../controllers/authController");

const authMiddleware = require("../middleware/authMiddleware");

// Register
router.post("/register", registerUser);

// Verify OTP
router.post("/verify-email", verifyEmailOTP);

// Resend OTP
router.post("/resend-otp", resendEmailOTP);

// Login
router.post("/login", loginUser);

// Profile
router.get("/profile", authMiddleware, getProfile);

module.exports = router;