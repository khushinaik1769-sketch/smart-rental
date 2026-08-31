const express = require("express");

const savedPropertyController = require("../controllers/savedPropertyController");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();


// SAVE PROPERTY
router.post(
  "/:propertyId",
  authMiddleware,
  savedPropertyController.saveProperty
);


// GET MY SAVED PROPERTIES
router.get(
  "/",
  authMiddleware,
  savedPropertyController.getSavedProperties
);


// REMOVE SAVED PROPERTY
router.delete(
  "/:propertyId",
  authMiddleware,
  savedPropertyController.removeSavedProperty
);


module.exports = router;