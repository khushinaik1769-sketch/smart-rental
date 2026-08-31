const mongoose = require("mongoose");

const savedPropertySchema = new mongoose.Schema(
  {
    // ==========================================
    // USER
    // ==========================================

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // ==========================================
    // PROPERTY
    // ==========================================

    property: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Property",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

// ==========================================
// PREVENT DUPLICATE SAVED PROPERTY
// ==========================================

savedPropertySchema.index(
  {
    user: 1,
    property: 1,
  },
  {
    unique: true,
  }
);

// ==========================================
// MODEL
// ==========================================

const SavedProperty = mongoose.model(
  "SavedProperty",
  savedPropertySchema
);

module.exports = SavedProperty;