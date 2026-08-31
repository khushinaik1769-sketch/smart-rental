const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    tenant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    property: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Property",
      required: true,
    },

    // ==========================================
    // RENTAL REQUEST
    // ==========================================

    rentalRequest: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "RentalRequest",
    },

    // ==========================================
    // BOOKING TYPE
    // ==========================================

    bookingType: {
      type: String,
      enum: [
        "property_visit",
        "rental",
      ],
      default: "property_visit",
    },

    // ==========================================
    // PROPERTY VISIT / RENTAL START DATE
    // ==========================================

    visitDate: {
      type: Date,
      required: true,
    },

    // ==========================================
    // PROPERTY VISIT TIME
    // ==========================================

    // Existing property visit booking साठी
    // time required आहे.
    //
    // Rental approval booking साठी actual
    // visitTime नसल्यामुळे default value ठेवली आहे.

    visitTime: {
      type: String,
      required: true,
      default: "Move-in Date",
    },

    // ==========================================
    // MONTHLY RENT
    // ==========================================

    monthlyRent: {
      type: Number,
      required: true,
    },

    // ==========================================
    // NOTES
    // ==========================================

    notes: {
      type: String,
      default: "",
    },

    // ==========================================
    // BOOKING STATUS
    // ==========================================

    status: {
      type: String,
      enum: [
        "pending",
        "confirmed",
        "rejected",
        "cancelled",
      ],
      default: "pending",
    },
  },
  {
    timestamps: true,
  }
);

const Booking = mongoose.model(
  "Booking",
  bookingSchema
);

module.exports = Booking;