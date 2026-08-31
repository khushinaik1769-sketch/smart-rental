const express = require("express");

const router = express.Router();

const {
  createBooking,
  getMyBookings,
  getOwnerBookings,
  updateBookingStatus,
  cancelBooking,
} = require("../controllers/bookingController");

const authMiddleware = require("../middleware/authMiddleware");

// ==========================================
// CREATE PROPERTY VISIT BOOKING
// ==========================================

router.post(
  "/property/:propertyId",
  authMiddleware,
  createBooking
);

// ==========================================
// TENANT - MY BOOKINGS
// ==========================================

router.get(
  "/my",
  authMiddleware,
  getMyBookings
);

// ==========================================
// OWNER - RECEIVED BOOKINGS
// ==========================================

router.get(
  "/owner",
  authMiddleware,
  getOwnerBookings
);

// ==========================================
// OWNER - CONFIRM / REJECT BOOKING
// ==========================================

router.put(
  "/:bookingId/status",
  authMiddleware,
  updateBookingStatus
);

// ==========================================
// TENANT - CANCEL BOOKING
// ==========================================

router.put(
  "/:bookingId/cancel",
  authMiddleware,
  cancelBooking
);

module.exports = router;