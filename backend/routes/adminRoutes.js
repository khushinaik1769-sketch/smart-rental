const express = require("express");

const router = express.Router();

const {
  getAdminDashboard,

  getAllUsers,
  getAllOwners,
  deleteUser,

  getAllProperties,
  updatePropertyStatus,
  deleteProperty,

  getAllBookings,
  updateBookingStatus,
  deleteBooking,
} = require(
  "../controllers/adminController"
);

const authMiddleware = require(
  "../middleware/authMiddleware"
);

const adminMiddleware = require(
  "../middleware/adminMiddleware"
);


// ======================================================
// ADMIN PROTECTION
// ======================================================

router.use(authMiddleware);
router.use(adminMiddleware);


// ======================================================
// DASHBOARD
// ======================================================

router.get(
  "/dashboard",
  getAdminDashboard
);


// ======================================================
// USERS
// ======================================================

router.get(
  "/users",
  getAllUsers
);

router.delete(
  "/users/:userId",
  deleteUser
);


// ======================================================
// OWNERS
// ======================================================

router.get(
  "/owners",
  getAllOwners
);


// ======================================================
// PROPERTIES
// ======================================================

router.get(
  "/properties",
  getAllProperties
);

router.patch(
  "/properties/:propertyId/status",
  updatePropertyStatus
);

router.delete(
  "/properties/:propertyId",
  deleteProperty
);


// ======================================================
// BOOKINGS
// ======================================================

router.get(
  "/bookings",
  getAllBookings
);

router.patch(
  "/bookings/:bookingId/status",
  updateBookingStatus
);

router.delete(
  "/bookings/:bookingId",
  deleteBooking
);


module.exports = router;