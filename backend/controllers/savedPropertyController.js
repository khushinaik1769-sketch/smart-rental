const SavedProperty = require("../models/SavedProperty");
const Property = require("../models/Property");

// ==========================================
// SAVE PROPERTY
// ==========================================

const saveProperty = async (req, res) => {
  try {
    const { propertyId } = req.params;

    // ==========================================
    // CHECK USER
    // ==========================================

    if (!req.user || !req.user.id) {
      return res.status(401).json({
        success: false,
        message: "User authentication required",
      });
    }

    // ==========================================
    // CHECK PROPERTY
    // ==========================================

    const property =
      await Property.findById(propertyId);

    if (!property) {
      return res.status(404).json({
        success: false,
        message: "Property not found",
      });
    }

    // ==========================================
    // CHECK ALREADY SAVED
    // ==========================================

    const existingSavedProperty =
      await SavedProperty.findOne({
        user: req.user.id,
        property: propertyId,
      });

    if (existingSavedProperty) {
      return res.status(400).json({
        success: false,
        message: "Property already saved",
      });
    }

    // ==========================================
    // SAVE PROPERTY
    // ==========================================

    const savedProperty =
      await SavedProperty.create({
        user: req.user.id,
        property: propertyId,
      });

    // ==========================================
    // POPULATE PROPERTY
    // ==========================================

    const populatedSavedProperty =
      await SavedProperty.findById(
        savedProperty._id
      ).populate({
        path: "property",
        populate: {
          path: "owner",
          select: "name email phone",
        },
      });

    // ==========================================
    // RESPONSE
    // ==========================================

    return res.status(201).json({
      success: true,
      message: "Property saved successfully",
      savedProperty:
        populatedSavedProperty,
    });

  } catch (error) {
    console.error(
      "Save Property Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        error.message ||
        "Server error",
    });
  }
};

// ==========================================
// GET MY SAVED PROPERTIES
// ==========================================

const getSavedProperties = async (
  req,
  res
) => {
  try {
    // ==========================================
    // CHECK USER
    // ==========================================

    if (!req.user || !req.user.id) {
      return res.status(401).json({
        success: false,
        message: "User authentication required",
      });
    }

    // ==========================================
    // GET SAVED PROPERTIES
    // ==========================================

    const savedProperties =
      await SavedProperty.find({
        user: req.user.id,
      })
        .populate({
          path: "property",
          populate: {
            path: "owner",
            select: "name email phone",
          },
        })
        .sort({
          createdAt: -1,
        });

    // ==========================================
    // RESPONSE
    // ==========================================

    return res.status(200).json({
      success: true,
      count: savedProperties.length,
      savedProperties,
    });

  } catch (error) {
    console.error(
      "Get Saved Properties Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        error.message ||
        "Server error",
    });
  }
};

// ==========================================
// REMOVE SAVED PROPERTY
// ==========================================

const removeSavedProperty = async (
  req,
  res
) => {
  try {
    const { propertyId } = req.params;

    // ==========================================
    // CHECK USER
    // ==========================================

    if (!req.user || !req.user.id) {
      return res.status(401).json({
        success: false,
        message: "User authentication required",
      });
    }

    // ==========================================
    // REMOVE
    // ==========================================

    const deletedProperty =
      await SavedProperty.findOneAndDelete({
        user: req.user.id,
        property: propertyId,
      });

    if (!deletedProperty) {
      return res.status(404).json({
        success: false,
        message:
          "Saved property not found",
      });
    }

    // ==========================================
    // RESPONSE
    // ==========================================

    return res.status(200).json({
      success: true,
      message:
        "Property removed from saved properties",
    });

  } catch (error) {
    console.error(
      "Remove Saved Property Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        error.message ||
        "Server error",
    });
  }
};

// ==========================================
// EXPORT
// ==========================================

module.exports = {
  saveProperty,
  getSavedProperties,
  removeSavedProperty,
};