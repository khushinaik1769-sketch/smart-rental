const express = require("express");

const {
  addProperty,
  getAllProperties,
  getOwnerProperties,
  getPropertyById,
  updateProperty,
  deleteProperty,
  searchProperties,
} = require("../controllers/propertyController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();

// ==========================================
// SEARCH & FILTER
// ==========================================

router.get("/search", searchProperties);

// ==========================================
// GET OWNER PROPERTIES
// IMPORTANT: Keep this BEFORE /:id
// ==========================================

router.get(
  "/owner",
  protect,
  getOwnerProperties
);

// ==========================================
// GET ALL PROPERTIES
// ==========================================

router.get(
  "/",
  getAllProperties
);

// ==========================================
// GET SINGLE PROPERTY
// ==========================================

router.get(
  "/:id",
  getPropertyById
);

// ==========================================
// ADD PROPERTY
// ==========================================

router.post(
  "/",
  protect,
  addProperty
);

// ==========================================
// UPDATE PROPERTY
// ==========================================

router.put(
  "/:id",
  protect,
  updateProperty
);

// ==========================================
// DELETE PROPERTY
// ==========================================

router.delete(
  "/:id",
  protect,
  deleteProperty
);

module.exports = router;