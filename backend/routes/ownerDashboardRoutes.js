const express = require("express");

const {
  getOwnerDashboard,
} = require("../controllers/ownerDashboardController");

const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// ==========================================
// OWNER DASHBOARD
// ==========================================

router.get(
  "/dashboard",
  authMiddleware,
  getOwnerDashboard
);

module.exports = router;