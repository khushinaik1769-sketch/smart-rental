const express = require("express");

const {
  createRentalRequest,
  getOwnerRequests,
  getTenantRequests,
  acceptRentalRequest,
  rejectRentalRequest,
} = require(
  "../controllers/rentalRequestController"
);

const authMiddleware = require(
  "../middleware/authMiddleware"
);

const router = express.Router();

// ==========================================
// TENANT - CREATE RENTAL REQUEST
// ==========================================

router.post(
  "/:propertyId",
  authMiddleware,
  createRentalRequest
);

// ==========================================
// OWNER - GET RENTAL REQUESTS
// ==========================================

router.get(
  "/owner",
  authMiddleware,
  getOwnerRequests
);

// ==========================================
// TENANT - GET OWN REQUESTS
// ==========================================

router.get(
  "/tenant",
  authMiddleware,
  getTenantRequests
);

// ==========================================
// OWNER - APPROVE REQUEST
// ==========================================

router.put(
  "/:id/accept",
  authMiddleware,
  acceptRentalRequest
);

// ==========================================
// OWNER - REJECT REQUEST
// ==========================================

router.put(
  "/:id/reject",
  authMiddleware,
  rejectRentalRequest
);

module.exports = router;