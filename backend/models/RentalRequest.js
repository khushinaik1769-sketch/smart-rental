const mongoose = require("mongoose");

const rentalRequestSchema = new mongoose.Schema(
  {
    // ==========================================
    // TENANT
    // ==========================================

    tenant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // ==========================================
    // OWNER
    // ==========================================

    owner: {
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

    // ==========================================
    // MOVE-IN DATE
    // ==========================================

    moveInDate: {
      type: Date,
      required: true,
    },

    // ==========================================
    // TENANT MESSAGE
    // ==========================================

    message: {
      type: String,
      trim: true,
      default: "",
    },

    // ==========================================
    // REQUEST STATUS
    // ==========================================

    status: {
      type: String,
      enum: [
        "pending",
        "approved",
        "rejected",
      ],
      default: "pending",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "RentalRequest",
  rentalRequestSchema
);