const Booking = require("../models/Booking");
const Property = require("../models/Property");

// CREATE PROPERTY VISIT BOOKING
const createBooking = async (req, res) => {
  try {
    const { propertyId } = req.params;
    const { visitDate, visitTime, notes } = req.body;

    // Validate date and time
    if (!visitDate || !visitTime) {
      return res.status(400).json({
        success: false,
        message: "Visit date and time are required",
      });
    }
    // Find property
    const property = await Property.findById(propertyId);
    if (!property) {
      return res.status(404).json({
        success: false,
        message: "Property not found",
      });
    }
    // Property should be available
    if (property.status !== "available") {
      return res.status(400).json({
        success: false,
        message: "This property is not available",
      });
    }
    // Tenant cannot book own property
    if (property.owner.toString() === req.user.id) {
      return res.status(403).json({
        success: false,
        message: "You cannot book your own property",
      });
    }

    // Validate visit date
    const selectedDate = new Date(visitDate);

    if (isNaN(selectedDate.getTime())) {
      return res.status(400).json({
        success: false,
        message: "Invalid visit date",
      });
    }

    // Remove time from selected date
    selectedDate.setHours(0, 0, 0, 0);

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Date cannot be in past
    if (selectedDate < today) {
      return res.status(400).json({
        success: false,
        message: "Visit date cannot be in the past",
      });
    }

    // Check existing booking
    const existingBooking = await Booking.findOne({
      tenant: req.user.id,
      property: propertyId,
      visitDate: selectedDate,
      visitTime,
      status: {
        $in: ["pending", "confirmed"],
      },
    });

    if (existingBooking) {
      return res.status(400).json({
        success: false,
        message: "You already booked this date and time",
      });
    }

    // Create booking
    const booking = await Booking.create({
      tenant: req.user.id,
      owner: property.owner,
      property: property._id,

      visitDate: selectedDate,
      visitTime,

      monthlyRent: property.rent,
      notes: notes || "",

      status: "pending",
    });

    // Populate booking
    const populatedBooking = await Booking.findById(
      booking._id
    )
      .populate("property")
      .populate("owner", "name email phone")
      .populate("tenant", "name email phone");

    res.status(201).json({
      success: true,
      message: "Property visit booked successfully",
      booking: populatedBooking,
    });
  } catch (error) {
    console.error("Create Booking Error:", error);

    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

// TENANT - MY BOOKINGS
const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({
      tenant: req.user.id,
    })
      .populate("property")
      .populate("owner", "name email phone")
      .sort({ visitDate: 1 });

    res.status(200).json({
      success: true,
      count: bookings.length,
      bookings,
    });
  } catch (error) {
    console.error("Get My Bookings Error:", error);

    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

// OWNER - RECEIVED BOOKINGS
const getOwnerBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({
      owner: req.user.id,
    })
      .populate("tenant", "name email phone")
      .populate("property")
      .sort({ visitDate: 1 });
    res.status(200).json({
      success: true,
      count: bookings.length,
      bookings,
    });
  } catch (error) {
    console.error("Get Owner Bookings Error:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};
// OWNER - ACCEPT / REJECT BOOKING
const updateBookingStatus = async (req, res) => {
  try {
    const { bookingId } = req.params;
    const { status } = req.body;

    // Only confirmed/rejected allowed
    if (!["confirmed", "rejected"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Owner can only confirm or reject booking",
      });
    }

    // Find booking
    const booking = await Booking.findById(bookingId);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }

    // Only owner can update
    if (booking.owner.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to update this booking",
      });
    }

    // Only pending booking
    if (booking.status !== "pending") {
      return res.status(400).json({
        success: false,
        message: "Only pending bookings can be updated",
      });
    }

    // Update status
    booking.status = status;
    await booking.save();
    res.status(200).json({
      success: true,
      message:
        status === "confirmed"
          ? "Booking confirmed successfully"
          : "Booking rejected successfully",
      booking,
    });
  } catch (error) {
    console.error("Update Booking Status Error:", error);

    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

// TENANT - CANCEL BOOKING
const cancelBooking = async (req, res) => {
  try {
    const { bookingId } = req.params;
    // Find booking
    const booking = await Booking.findById(bookingId);
    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }
    // Only tenant can cancel
    if (booking.tenant.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to cancel this booking",
      });
    }
    // Cannot cancel rejected/cancelled
    if (
      booking.status === "rejected" ||
      booking.status === "cancelled"
    ) {
      return res.status(400).json({
        success: false,
        message: "This booking cannot be cancelled",
      });
    }
    // Cancel booking
    booking.status = "cancelled";
    await booking.save();
    res.status(200).json({
      success: true,
      message: "Booking cancelled successfully",
      booking,
    });
  } catch (error) {
    console.error("Cancel Booking Error:", error);

    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

// EXPORT
module.exports = {
  createBooking,
  getMyBookings,
  getOwnerBookings,
  updateBookingStatus,
  cancelBooking,
};